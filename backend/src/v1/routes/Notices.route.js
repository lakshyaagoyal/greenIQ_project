import { Router } from "express";
import noticesController from "../controllers/notices/notices";
import authMiddleware from "../middlewares/Auth.middleware";

const router = Router();

// Public route - anyone can view notices (no auth required)
router.get("/", noticesController.getNoticesPublic);
router.get("/stats", authMiddleware, noticesController.getNoticeStats);

// Protected routes - auth required for mutations
router.post("/", authMiddleware, noticesController.createNotice);
router.put("/:id", authMiddleware, noticesController.updateNotice);
router.delete("/:id", authMiddleware, noticesController.deleteNotice);

// Also keep an auth-gated version for admin/admin endpoints
router.get("/auth", authMiddleware, noticesController.getNotices);

export default router;
