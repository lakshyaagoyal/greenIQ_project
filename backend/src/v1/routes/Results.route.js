import { Router } from "express";
import resultsController from "../controllers/results/results";
import authMiddleware from "../middlewares/Auth.middleware";

const router = Router();

router.get("/", authMiddleware, resultsController.getResults);
router.get("/summary", authMiddleware, resultsController.getResultSummary);
router.post("/", authMiddleware, resultsController.createResult);
router.put("/:id", authMiddleware, resultsController.updateResult);
router.delete("/:id", authMiddleware, resultsController.deleteResult);

export default router;
