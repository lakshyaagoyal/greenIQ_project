import express from "express";
import authMiddleware from "../middlewares/Auth.middleware";
import testTakingController from "../controllers/test/test-taking";
import { validate } from "../middlewares/validate.middleware";
import { submitTestAnswersSchema } from "../validators/test.validator";

const router = express.Router();

// Get test questions (view a test)
router.get(
  "/:testId/questions",
  authMiddleware,
  testTakingController.getTestQuestions
);

// Submit test answers
router.post(
  "/:testId/submit",
  authMiddleware,
  validate(submitTestAnswersSchema),
  testTakingController.submitTestAnswers
);

// Get user's past attempts for a test
router.get(
  "/:testId/attempts",
  authMiddleware,
  testTakingController.getUserAttempts
);

export default router;
