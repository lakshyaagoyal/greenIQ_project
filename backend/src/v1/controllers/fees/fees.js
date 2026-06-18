import { PrismaClient } from "@prisma/client";
import createError from "http-errors";
import { customResponse } from "../../../utils/Response";

const prisma = new PrismaClient();

const feesController = {
  // Get fee records with filters
  async getFees(req, res, next) {
    try {
      const { studentId, status, feeType, semester } = req.query;
      const where = {};

      if (studentId) where.studentId = studentId;
      if (status) where.status = status;
      if (feeType) where.feeType = feeType;
      if (semester) where.semester = semester;

      // Students can only view their own fees
      if (req.user.role === "student") {
        where.studentId = req.user.id;
      }

      const fees = await prisma.fee.findMany({
        where,
        orderBy: { dueDate: "asc" },
      });

      res.json(customResponse(200, fees));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Create a new fee record
  async createFee(req, res, next) {
    try {
      const { studentId, feeType, amount, dueDate, semester, academicYear, remarks } = req.body;

      if (!studentId || !feeType || !amount) {
        return res.status(400).json({ message: "studentId, feeType, and amount are required" });
      }

      const validFeeTypes = ["TUITION", "EXAM", "LAB", "LIBRARY", "SPORTS", "HOSTEL", "TRANSPORT", "OTHER"];
      if (!validFeeTypes.includes(feeType)) {
        return res.status(400).json({ message: `Invalid feeType. Must be one of: ${validFeeTypes.join(", ")}` });
      }

      const fee = await prisma.fee.create({
        data: {
          studentId,
          feeType,
          amount: parseFloat(amount),
          dueDate: dueDate ? new Date(dueDate) : null,
          semester,
          academicYear,
          remarks,
          status: "PENDING",
        },
      });

      res.status(201).json(customResponse(201, fee));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Record a payment
  async recordPayment(req, res, next) {
    try {
      const { id } = req.params;
      const { paidAmount, transactionId, paymentDate } = req.body;

      if (!paidAmount) {
        return res.status(400).json({ message: "paidAmount is required" });
      }

      const fee = await prisma.fee.findUnique({ where: { id } });
      if (!fee) return res.status(404).json({ message: "Fee record not found" });

      const newPaidAmount = fee.paidAmount + parseFloat(paidAmount);
      const newStatus = newPaidAmount >= fee.amount ? "PAID" : newPaidAmount > 0 ? "PARTIAL" : "PENDING";

      const updated = await prisma.fee.update({
        where: { id },
        data: {
          paidAmount: newPaidAmount,
          status: newStatus,
          transactionId: transactionId || null,
          paymentDate: paymentDate ? new Date(paymentDate) : new Date(),
        },
      });

      res.json(customResponse(200, updated));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Update fee record
  async updateFee(req, res, next) {
    try {
      const { id } = req.params;
      const { amount, dueDate, status, feeType, remarks } = req.body;

      const data = {};
      if (amount !== undefined) data.amount = parseFloat(amount);
      if (dueDate) data.dueDate = new Date(dueDate);
      if (status) data.status = status;
      if (feeType) data.feeType = feeType;
      if (remarks !== undefined) data.remarks = remarks;

      const fee = await prisma.fee.update({ where: { id }, data });
      res.json(customResponse(200, fee));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Delete fee record
  async deleteFee(req, res, next) {
    try {
      const { id } = req.params;
      await prisma.fee.delete({ where: { id } });
      res.json(customResponse(200, { message: "Fee record deleted successfully" }));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Get fee summary/analytics
  async getFeeSummary(req, res, next) {
    try {
      const { studentId } = req.query;
      const where = {};
      if (studentId) where.studentId = studentId;
      if (req.user.role === "student") where.studentId = req.user.id;

      const fees = await prisma.fee.findMany({ where });

      const totalAmount = fees.reduce((sum, f) => sum + f.amount, 0);
      const totalPaid = fees.reduce((sum, f) => sum + f.paidAmount, 0);
      const pendingAmount = totalAmount - totalPaid;
      const pendingCount = fees.filter(f => f.status === "PENDING" || f.status === "PARTIAL").length;
      const overdueCount = fees.filter(f => f.status === "OVERDUE").length;

      const byType = {};
      fees.forEach(f => {
        if (!byType[f.feeType]) byType[f.feeType] = { feeType: f.feeType, total: 0, paid: 0, count: 0 };
        byType[f.feeType].total += f.amount;
        byType[f.feeType].paid += f.paidAmount;
        byType[f.feeType].count += 1;
      });

      res.json(customResponse(200, {
        totalAmount,
        totalPaid,
        pendingAmount,
        pendingCount,
        overdueCount,
        totalRecords: fees.length,
        byType: Object.values(byType),
      }));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },
};

export default feesController;
