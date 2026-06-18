import express from "express";
import adminController from "../controllers/admin/admin";
import authMiddleware from "../middlewares/Auth.middleware";

const router = express.Router();

// All admin routes require auth + admin role middleware
const adminAuth = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin only." });
  }
  next();
};

// Dashboard
router.get("/dashboard", authMiddleware, adminAuth, adminController.getDashboardStats);
router.get("/analytics", authMiddleware, adminAuth, adminController.getAnalytics);

// Student Management
router.get("/students", authMiddleware, adminAuth, adminController.getAllStudents);
router.get("/students/:id", authMiddleware, adminAuth, adminController.getStudentById);
router.post("/students", authMiddleware, adminAuth, adminController.createStudent);
router.put("/students/:id", authMiddleware, adminAuth, adminController.updateStudent);
router.delete("/students/:id", authMiddleware, adminAuth, adminController.deleteStudent);

// Attendance
router.post("/attendance", authMiddleware, adminAuth, adminController.markAttendance);
router.get("/attendance", authMiddleware, adminAuth, adminController.getAttendance);

// Results
router.post("/results", authMiddleware, adminAuth, adminController.addResult);
router.get("/results", authMiddleware, adminAuth, adminController.getResults);
router.put("/results/:id", authMiddleware, adminAuth, adminController.updateResult);

// Fees
router.post("/fees", authMiddleware, adminAuth, adminController.addFee);
router.get("/fees", authMiddleware, adminAuth, adminController.getFees);
router.put("/fees/:id", authMiddleware, adminAuth, adminController.updateFeePayment);

// Notices
router.post("/notices", authMiddleware, adminAuth, adminController.createNotice);
router.get("/notices", authMiddleware, adminAuth, adminController.getNotices);
router.delete("/notices/:id", authMiddleware, adminAuth, adminController.deleteNotice);

// Classes
router.get("/classes", authMiddleware, adminAuth, adminController.getAllClasses);
router.post("/classes", authMiddleware, adminAuth, adminController.createClass);

// Activity Logs
router.get("/activity-logs", authMiddleware, adminAuth, adminController.getActivityLogs);

// Student-facing endpoints (no admin auth needed, just regular auth)
router.get("/my-attendance", authMiddleware, adminController.getStudentAttendance);
router.get("/my-results", authMiddleware, adminController.getStudentResults);
router.get("/my-fees", authMiddleware, adminController.getStudentFees);
router.get("/my-notices", authMiddleware, adminController.getNotices);

export default router;
