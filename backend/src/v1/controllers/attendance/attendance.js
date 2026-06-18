import { PrismaClient } from "@prisma/client";
import createError from "http-errors";
import { customResponse } from "../../../utils/Response";

const prisma = new PrismaClient();

const attendanceController = {
  // Get attendance records (with filters for student, class, date range)
  async getAttendance(req, res, next) {
    try {
      const { studentId, classId, startDate, endDate, status } = req.query;
      const where = {};
      
      if (studentId) where.studentId = studentId;
      if (classId) where.classId = classId;
      if (status) where.status = status;
      if (startDate || endDate) {
        where.date = {};
        if (startDate) where.date.gte = new Date(startDate);
        if (endDate) where.date.lte = new Date(endDate);
      }

      // Students can only view their own attendance
      if (req.user.role === "student") {
        where.studentId = req.user.id;
      }

      const records = await prisma.attendance.findMany({
        where,
        include: {
          student: { select: { id: true, name: true, email: true, classname: true } },
          class: { select: { id: true, name: true } },
        },
        orderBy: { date: "desc" },
      });

      res.json(customResponse(200, records));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Mark attendance for a student
  async markAttendance(req, res, next) {
    try {
      const { studentId, classId, date, status } = req.body;

      if (!studentId || !classId || !status) {
        return res.status(400).json({ message: "studentId, classId, and status are required" });
      }

      const validStatuses = ["PRESENT", "ABSENT", "LATE", "EXCUSED"];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: `Invalid status. Must be one of: ${validStatuses.join(", ")}` });
      }

      const record = await prisma.attendance.create({
        data: {
          studentId,
          classId,
          date: date ? new Date(date) : new Date(),
          status,
          markedBy: req.user.id,
        },
        include: {
          student: { select: { id: true, name: true } },
          class: { select: { id: true, name: true } },
        },
      });

      res.status(201).json(customResponse(201, record));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Bulk mark attendance
  async bulkMarkAttendance(req, res, next) {
    try {
      const { records } = req.body;
      if (!Array.isArray(records) || records.length === 0) {
        return res.status(400).json({ message: "records array is required" });
      }

      const created = await prisma.$transaction(
        records.map((r) =>
          prisma.attendance.create({
            data: {
              studentId: r.studentId,
              classId: r.classId,
              date: r.date ? new Date(r.date) : new Date(),
              status: r.status,
              markedBy: req.user.id,
            },
          })
        )
      );

      res.status(201).json(customResponse(201, { count: created.length, records: created }));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Update attendance record
  async updateAttendance(req, res, next) {
    try {
      const { id } = req.params;
      const { status, date } = req.body;

      const updated = await prisma.attendance.update({
        where: { id },
        data: {
          ...(status && { status }),
          ...(date && { date: new Date(date) }),
        },
      });

      res.json(customResponse(200, updated));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Get attendance statistics for a student or class
  async getAttendanceStats(req, res, next) {
    try {
      const { studentId, classId } = req.query;
      const where = {};
      if (studentId) where.studentId = studentId;
      if (classId) where.classId = classId;
      if (req.user.role === "student") where.studentId = req.user.id;

      const records = await prisma.attendance.findMany({ where });
      const total = records.length;
      const present = records.filter((r) => r.status === "PRESENT").length;
      const absent = records.filter((r) => r.status === "ABSENT").length;
      const late = records.filter((r) => r.status === "LATE").length;
      const excused = records.filter((r) => r.status === "EXCUSED").length;

      res.json(customResponse(200, {
        total,
        present,
        absent,
        late,
        excused,
        percentage: total > 0 ? Math.round((present / total) * 100) : 0,
      }));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },
};

export default attendanceController;
