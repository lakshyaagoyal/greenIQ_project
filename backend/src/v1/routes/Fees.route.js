import { Router } from "express";
import feesController from "../controllers/fees/fees";
import authMiddleware from "../middlewares/Auth.middleware";

const router = Router();

router.get("/", authMiddleware, feesController.getFees);
router.get("/summary", authMiddleware, feesController.getFeeSummary);
router.post("/", authMiddleware, feesController.createFee);
router.put("/:id", authMiddleware, feesController.updateFee);
router.delete("/:id", authMiddleware, feesController.deleteFee);
router.post("/:id/pay", authMiddleware, feesController.recordPayment);

export default router;
