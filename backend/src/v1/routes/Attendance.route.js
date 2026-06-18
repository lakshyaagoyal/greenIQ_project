import { Router } from "express";
import attendanceController from "../controllers/attendance/attendance";
import authMiddleware from "../middlewares/Auth.middleware";

const router = Router();

router.get("/", authMiddleware, attendanceController.getAttendance);
router.get("/stats", authMiddleware, attendanceController.getAttendanceStats);
router.post("/mark", authMiddleware, attendanceController.markAttendance);
router.post("/bulk", authMiddleware, attendanceController.bulkMarkAttendance);
router.put("/:id", authMiddleware, attendanceController.updateAttendance);

export default router;
