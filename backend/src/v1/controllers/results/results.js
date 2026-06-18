import { PrismaClient } from "@prisma/client";
import createError from "http-errors";
import { customResponse } from "../../../utils/Response";

const prisma = new PrismaClient();

const resultsController = {
  // Get results with filters
  async getResults(req, res, next) {
    try {
      const { studentId, examName, subject, semester } = req.query;
      const where = {};
      
      if (studentId) where.studentId = studentId;
      if (examName) where.examName = { contains: examName };
      if (subject) where.subject = { contains: subject };
      if (semester) where.semester = semester;

      // Students can only view their own results
      if (req.user.role === "student") {
        where.studentId = req.user.id;
      }

      const results = await prisma.result.findMany({
        where,
        orderBy: [{ examDate: "desc" }, { subject: "asc" }],
      });

      res.json(customResponse(200, results));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Create a new result entry
  async createResult(req, res, next) {
    try {
      const { studentId, examName, subject, marksObtained, totalMarks, grade, examDate, semester } = req.body;

      if (!studentId || !examName || !subject || marksObtained === undefined || !totalMarks) {
        return res.status(400).json({ message: "studentId, examName, subject, marksObtained, and totalMarks are required" });
      }

      const calculatedGrade = grade || calculateGrade(marksObtained, totalMarks);

      const result = await prisma.result.create({
        data: { studentId, examName, subject, marksObtained: parseFloat(marksObtained), totalMarks: parseFloat(totalMarks), grade: calculatedGrade, examDate: examDate ? new Date(examDate) : new Date(), semester },
      });

      res.status(201).json(customResponse(201, result));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Update a result
  async updateResult(req, res, next) {
    try {
      const { id } = req.params;
      const { marksObtained, totalMarks, grade, examName, subject, examDate, semester } = req.body;

      const data = {};
      if (marksObtained !== undefined) data.marksObtained = parseFloat(marksObtained);
      if (totalMarks !== undefined) data.totalMarks = parseFloat(totalMarks);
      if (grade) data.grade = grade;
      if (examName) data.examName = examName;
      if (subject) data.subject = subject;
      if (examDate) data.examDate = new Date(examDate);
      if (semester) data.semester = semester;

      // Auto-calculate grade if marks are updated but grade is not
      if ((marksObtained !== undefined || totalMarks !== undefined) && !grade) {
        const existing = await prisma.result.findUnique({ where: { id } });
        const finalMarks = marksObtained !== undefined ? marksObtained : existing.marksObtained;
        const finalTotal = totalMarks !== undefined ? totalMarks : existing.totalMarks;
        data.grade = calculateGrade(finalMarks, finalTotal);
      }

      const result = await prisma.result.update({ where: { id }, data });
      res.json(customResponse(200, result));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Delete a result
  async deleteResult(req, res, next) {
    try {
      const { id } = req.params;
      await prisma.result.delete({ where: { id } });
      res.json(customResponse(200, { message: "Result deleted successfully" }));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Get result summary/analytics for a student
  async getResultSummary(req, res, next) {
    try {
      const studentId = req.query.studentId || (req.user.role === "student" ? req.user.id : null);
      if (!studentId) return res.status(400).json({ message: "studentId is required" });

      const results = await prisma.result.findMany({ where: { studentId } });

      const totalExams = [...new Set(results.map(r => r.examName))].length;
      const totalSubjects = [...new Set(results.map(r => r.subject))].length;
      const totalMarks = results.reduce((sum, r) => sum + r.marksObtained, 0);
      const totalPossible = results.reduce((sum, r) => sum + r.totalMarks, 0);
      const overallPercentage = totalPossible > 0 ? Math.round((totalMarks / totalPossible) * 100) : 0;

      // Group by exam
      const byExam = {};
      results.forEach(r => {
        if (!byExam[r.examName]) byExam[r.examName] = { examName: r.examName, subjects: [], totalObtained: 0, totalPossible: 0 };
        byExam[r.examName].subjects.push(r);
        byExam[r.examName].totalObtained += r.marksObtained;
        byExam[r.examName].totalPossible += r.totalMarks;
      });

      res.json(customResponse(200, {
        totalExams,
        totalSubjects,
        overallPercentage,
        totalMarksObtained: totalMarks,
        totalMarksPossible: totalPossible,
        examBreakdown: Object.values(byExam),
      }));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },
};

function calculateGrade(obtained, total) {
  const percentage = (obtained / total) * 100;
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B+";
  if (percentage >= 60) return "B";
  if (percentage >= 50) return "C";
  if (percentage >= 40) return "D";
  return "F";
}

export default resultsController;
