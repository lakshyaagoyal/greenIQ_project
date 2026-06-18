import express from "express";
import {
  loginController,
} from "../controllers";
import authMiddleware from "../middlewares/Auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import { loginSchema, registerSchema } from "../validators/auth.validator";

const router = express.Router();

router.post("/login", validate(loginSchema), loginController.login);
router.post("/register", validate(registerSchema), loginController.register);
router.post("/logout", authMiddleware, loginController.logout);
router.post("/send-verification-code", loginController.sendVerificationCode);
router.post("/verify-email", loginController.verifyEmail);
export default router;
