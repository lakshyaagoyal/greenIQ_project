import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { customResponse } from "../../../utils/Response";

const prisma = new PrismaClient();

const adminController = {
  // ============ DASHBOARD STATS ============
  async getDashboardStats(req, res, next) {
    try {
      const [totalStudents, totalMentors, totalClasses, totalTests, pendingFees, recentActivities] = await Promise.all([
        prisma.user.count({ where: { role: "student" } }),
        prisma.user.count({ where: { role: "mentor" } }),
        prisma.class.count(),
        prisma.test.count(),
        prisma.fee.count({ where: { status: "PENDING" } }),
        prisma.activityLog.findMany({
          orderBy: { createdAt: "desc" },
          take: 10,
          include: { user: { select: { name: true, email: true, role: true } } },
        }),
      ]);

      const totalFees = await prisma.fee.aggregate({ _sum: { amount: true } });
      const collectedFees = await prisma.fee.aggregate({ _sum: { paidAmount: true }, where: { status: "PAID" } });
      const totalRevenue = totalFees._sum.amount || 0;
      const collectedRevenue = collectedFees._sum.paidAmount || 0;

      res.json(customResponse(200, {
        totalStudents,
        totalMentors,
        totalClasses,
        totalTests,
        pendingFees,
        totalRevenue,
        collectedRevenue,
        pendingRevenue: totalRevenue - collectedRevenue,
        recentActivities,
      }));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  // ============ STUDENT MANAGEMENT ============
  async getAllStudents(req, res, next) {
    try {
      const { search, class: className, page = 1, limit = 20 } = req.query;
      const where = { role: "student" };
      if (search) {
        where.OR = [
          { name: { contains: search } },
          { email: { contains: search } },
          { phonenumber: { contains: search } },
        ];
      }
      if (className) {
        where.classname = className;
      }

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const [students, total] = await Promise.all([
        prisma.user.findMany({
          where,
          skip,
          take: parseInt(limit),
          orderBy: { createdAt: "desc" },
          select: {
            id: true, name: true, email: true, phonenumber: true,
            classname: true, role: true, createdAt: true,
          },
        }),
        prisma.user.count({ where }),
      ]);

      res.json(customResponse(200, {
        students,
        pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / parseInt(limit)) },
      }));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async getStudentById(req, res, next) {
    try {
      const { id } = req.params;
      const student = await prisma.user.findUnique({
        where: { id },
        select: {
          id: true, name: true, email: true, phonenumber: true,
          classname: true, role: true, createdAt: true, updatedAt: true,
          Attendance: { orderBy: { date: "desc" }, take: 20 },
          attempts: { include: { test: { select: { title: true } } }, orderBy: { completedAt: "desc" }, take: 10 },
        },
      });
      if (!student) return res.status(404).json(customResponse(404, "Student not found"));
      res.json(customResponse(200, student));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async createStudent(req, res, next) {
    try {
      const { name, email, password, phonenumber, classname, role = "student" } = req.body;
      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) return res.status(400).json(customResponse(400, "Email already exists"));

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const student = await prisma.user.create({
        data: { name, email, password: hashedPassword, phonenumber, classname: classname || "", role },
        select: { id: true, name: true, email: true, phonenumber: true, classname: true, role: true },
      });

      await prisma.activityLog.create({
        data: { userId: req.user.id, action: "CREATE_STUDENT", resource: `User:${student.id}`, details: `Created student ${name}` },
      });

      res.status(201).json(customResponse(201, student));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async updateStudent(req, res, next) {
    try {
      const { id } = req.params;
      const { name, email, phonenumber, classname } = req.body;
      const data = {};
      if (name) data.name = name;
      if (email) data.email = email;
      if (phonenumber) data.phonenumber = phonenumber;
      if (classname !== undefined) data.classname = classname;

      const student = await prisma.user.update({
        where: { id },
        data,
        select: { id: true, name: true, email: true, phonenumber: true, classname: true, role: true },
      });

      await prisma.activityLog.create({
        data: { userId: req.user.id, action: "UPDATE_STUDENT", resource: `User:${id}`, details: `Updated student ${name}` },
      });

      res.json(customResponse(200, student));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async deleteStudent(req, res, next) {
    try {
      const { id } = req.params;
      await prisma.user.delete({ where: { id } });

      await prisma.activityLog.create({
        data: { userId: req.user.id, action: "DELETE_STUDENT", resource: `User:${id}`, details: `Deleted student ${id}` },
      });

      res.json(customResponse(200, "Student deleted successfully"));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  // ============ ATTENDANCE MANAGEMENT ============
  async markAttendance(req, res, next) {
    try {
      const { records } = req.body; // Array of { studentId, status, date? }
      const results = [];
      for (const record of records) {
        const attendance = await prisma.attendance.create({
          data: {
            studentId: record.studentId,
            classId: req.body.classId || "",
            status: record.status,
            date: record.date ? new Date(record.date) : new Date(),
            markedBy: req.user.id,
          },
        });
        results.push(attendance);
      }

      await prisma.activityLog.create({
        data: {
          userId: req.user.id, action: "MARK_ATTENDANCE",
          details: `Marked attendance for ${records.length} students`,
        },
      });

      res.status(201).json(customResponse(201, { count: results.length, records: results }));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async getAttendance(req, res, next) {
    try {
      const { studentId, classId, startDate, endDate, page = 1, limit = 50 } = req.query;
      const where = {};
      if (studentId) where.studentId = studentId;
      if (classId) where.classId = classId;
      if (startDate || endDate) {
        where.date = {};
        if (startDate) where.date.gte = new Date(startDate);
        if (endDate) where.date.lte = new Date(endDate);
      }

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const [records, total] = await Promise.all([
        prisma.attendance.findMany({
          where,
          include: { student: { select: { name: true, email: true, classname: true } } },
          orderBy: { date: "desc" },
          skip,
          take: parseInt(limit),
        }),
        prisma.attendance.count({ where }),
      ]);

      res.json(customResponse(200, {
        records,
        pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / parseInt(limit)) },
      }));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async getStudentAttendance(req, res, next) {
    try {
      const studentId = req.user.id;
      const records = await prisma.attendance.findMany({
        where: { studentId },
        orderBy: { date: "desc" },
        take: 100,
      });

      const present = records.filter(r => r.status === "PRESENT").length;
      const absent = records.filter(r => r.status === "ABSENT").length;
      const late = records.filter(r => r.status === "LATE").length;
      const total = records.length;

      res.json(customResponse(200, {
        records,
        summary: { total, present, absent, late, percentage: total > 0 ? Math.round((present / total) * 100) : 0 },
      }));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  // ============ EXAM / RESULT MANAGEMENT ============
  async addResult(req, res, next) {
    try {
      const { studentId, examName, subject, marksObtained, totalMarks, grade, semester } = req.body;
      const result = await prisma.result.create({
        data: { studentId, examName, subject, marksObtained: parseFloat(marksObtained), totalMarks: parseFloat(totalMarks), grade, semester },
      });

      await prisma.activityLog.create({
        data: { userId: req.user.id, action: "ADD_RESULT", resource: `Result:${result.id}`, details: `Added result for ${examName}` },
      });

      res.status(201).json(customResponse(201, result));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async getResults(req, res, next) {
    try {
      const { studentId, examName, page = 1, limit = 50 } = req.query;
      const where = {};
      if (studentId) where.studentId = studentId;
      if (examName) where.examName = { contains: examName };

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const [results, total] = await Promise.all([
        prisma.result.findMany({
          where,
          orderBy: { examDate: "desc" },
          skip,
          take: parseInt(limit),
        }),
        prisma.result.count({ where }),
      ]);

      res.json(customResponse(200, {
        results,
        pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / parseInt(limit)) },
      }));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async getStudentResults(req, res, next) {
    try {
      const studentId = req.user.id;
      const results = await prisma.result.findMany({
        where: { studentId },
        orderBy: { examDate: "desc" },
      });

      const totalMarks = results.reduce((sum, r) => sum + r.totalMarks, 0);
      const obtainedMarks = results.reduce((sum, r) => sum + r.marksObtained, 0);

      res.json(customResponse(200, {
        results,
        summary: {
          totalExams: results.length,
          totalMarks,
          obtainedMarks,
          percentage: totalMarks > 0 ? Math.round((obtainedMarks / totalMarks) * 100) : 0,
        },
      }));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async updateResult(req, res, next) {
    try {
      const { id } = req.params;
      const { marksObtained, grade, examName, subject, totalMarks } = req.body;
      const data = {};
      if (marksObtained !== undefined) data.marksObtained = parseFloat(marksObtained);
      if (grade) data.grade = grade;
      if (examName) data.examName = examName;
      if (subject) data.subject = subject;
      if (totalMarks !== undefined) data.totalMarks = parseFloat(totalMarks);

      const result = await prisma.result.update({ where: { id }, data });
      res.json(customResponse(200, result));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  // ============ FEE MANAGEMENT ============
  async addFee(req, res, next) {
    try {
      const { studentId, studentName, feeType, amount, dueDate, semester, academicYear, remarks } = req.body;
      const fee = await prisma.fee.create({
        data: {
          studentId, studentName, feeType, amount: parseFloat(amount),
          dueDate: dueDate ? new Date(dueDate) : null,
          semester, academicYear, remarks,
        },
      });

      await prisma.activityLog.create({
        data: { userId: req.user.id, action: "ADD_FEE", resource: `Fee:${fee.id}`, details: `Added fee for ${studentName || studentId}` },
      });

      res.status(201).json(customResponse(201, fee));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async getFees(req, res, next) {
    try {
      const { studentId, status, page = 1, limit = 50 } = req.query;
      const where = {};
      if (studentId) where.studentId = studentId;
      if (status) where.status = status;

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const [fees, total] = await Promise.all([
        prisma.fee.findMany({
          where,
          orderBy: { createdAt: "desc" },
          skip,
          take: parseInt(limit),
        }),
        prisma.fee.count({ where }),
      ]);

      res.json(customResponse(200, {
        fees,
        pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / parseInt(limit)) },
      }));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async getStudentFees(req, res, next) {
    try {
      const studentId = req.user.id;
      const fees = await prisma.fee.findMany({
        where: { studentId },
        orderBy: { createdAt: "desc" },
      });

      const totalAmount = fees.reduce((sum, f) => sum + f.amount, 0);
      const totalPaid = fees.reduce((sum, f) => sum + f.paidAmount, 0);
      const pending = fees.filter(f => f.status === "PENDING" || f.status === "OVERDUE").length;

      res.json(customResponse(200, { fees, summary: { totalAmount, totalPaid, pending, totalRecords: fees.length } }));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async updateFeePayment(req, res, next) {
    try {
      const { id } = req.params;
      const { paidAmount, status, transactionId } = req.body;
      const data = {};
      if (paidAmount !== undefined) data.paidAmount = parseFloat(paidAmount);
      if (status) data.status = status;
      if (transactionId) data.transactionId = transactionId;
      data.paymentDate = new Date();

      const fee = await prisma.fee.update({ where: { id }, data });

      await prisma.activityLog.create({
        data: { userId: req.user.id, action: "UPDATE_FEE", resource: `Fee:${id}`, details: `Updated fee payment - ${status}` },
      });

      res.json(customResponse(200, fee));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  // ============ NOTICE MANAGEMENT ============
  async createNotice(req, res, next) {
    try {
      const { title, content, type, priority, classId, targetRole } = req.body;
      const notice = await prisma.notice.create({
        data: {
          title, content, type: type || "GENERAL", priority: priority || "NORMAL",
          authorId: req.user.id, author: req.user.name,
          classId, targetRole: targetRole || "all",
        },
      });

      await prisma.activityLog.create({
        data: { userId: req.user.id, action: "CREATE_NOTICE", resource: `Notice:${notice.id}`, details: `Created notice: ${title}` },
      });

      res.status(201).json(customResponse(201, notice));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async getNotices(req, res, next) {
    try {
      const { type, page = 1, limit = 20 } = req.query;
      const where = { published: true };
      if (type) where.type = type;

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const [notices, total] = await Promise.all([
        prisma.notice.findMany({
          where,
          orderBy: { createdAt: "desc" },
          skip,
          take: parseInt(limit),
        }),
        prisma.notice.count({ where }),
      ]);

      res.json(customResponse(200, {
        notices,
        pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / parseInt(limit)) },
      }));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async deleteNotice(req, res, next) {
    try {
      const { id } = req.params;
      await prisma.notice.delete({ where: { id } });
      res.json(customResponse(200, "Notice deleted successfully"));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  // ============ ANALYTICS ============
  async getAnalytics(req, res, next) {
    try {
      const [studentsPerClass, attendanceStats, testStats] = await Promise.all([
        prisma.user.groupBy({ by: ["classname"], where: { role: "student" }, _count: { id: true } }),
        prisma.attendance.groupBy({ by: ["status"], _count: { id: true } }),
        prisma.testAttempt.aggregate({ _avg: { score: true }, _count: { id: true } }),
      ]);

      res.json(customResponse(200, {
        studentsPerClass,
        attendanceStats,
        testStats: {
          totalAttempts: testStats._count.id,
          averageScore: testStats._avg.score || 0,
        },
      }));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  // ============ CLASS MANAGEMENT ============
  async getAllClasses(req, res, next) {
    try {
      const classes = await prisma.class.findMany({
        include: { _count: { select: { users: true, subjects: true, tests: true } } },
      });
      res.json(customResponse(200, classes));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  async createClass(req, res, next) {
    try {
      const { name } = req.body;
      const cls = await prisma.class.create({ data: { name } });
      res.status(201).json(customResponse(201, cls));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  // ============ ACTIVITY LOGS ============
  async getActivityLogs(req, res, next) {
    try {
      const logs = await prisma.activityLog.findMany({
        orderBy: { createdAt: "desc" },
        take: 100,
        include: { user: { select: { name: true, email: true, role: true } } },
      });
      res.json(customResponse(200, logs));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },
};

export default adminController;
