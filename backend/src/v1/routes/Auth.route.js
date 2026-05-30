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
export default router;
