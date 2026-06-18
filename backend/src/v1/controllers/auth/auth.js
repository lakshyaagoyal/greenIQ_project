import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import createError from "http-errors";
import { customResponse } from "../../../utils/Response";

const prisma = new PrismaClient();

function ms(duration) {
  const match = duration.match(/^(\d+)\s*([a-z]+)$/i);
  if (!match) return 30 * 60 * 1000; // default 30 min
  const val = parseInt(match[1], 10);
  const unit = match[2].toLowerCase();
  switch (unit) {
    case 's': return val * 1000;
    case 'm': return val * 60 * 1000;
    case 'h': return val * 60 * 60 * 1000;
    case 'd': return val * 24 * 60 * 60 * 1000;
    default: return val * 1000;
  }
}

const loginController = {
  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      // Find user by email
      const user = await prisma.user.findUnique({
        where: { email },
      });

      if (!user) {
        return next(createError.Unauthorized("Verify your Credentials"));
      }

      const isPasswordMatch = await bcrypt.compare(password, user.password);
      if (!isPasswordMatch) {
        return next(createError.Unauthorized("Verify your Credentials"));
      }

      // Generate JWT token
      const accessToken = jwt.sign(
        { id: user.id, role: user.role },
        process.env.USER_ACCESS_SECRET,
        { expiresIn: "7d" }
      );

      // Set cookie (non-blocking, best-effort)
      try {
        res.cookie("accessToken", accessToken, {
          maxAge: ms("7d"),
          httpOnly: true,
          sameSite: "lax",
        });
      } catch (e) {
        // Cookie setting failure should not break login
      }

      res.json(customResponse(200, {
        accessToken,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          classname: user.classname,
          phonenumber: user.phonenumber,
          emailVerified: user.emailVerified,
        }
      }));
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  async logout(req, res, next) {
    try {
      res.clearCookie("accessToken");
      res.json(customResponse(200, "Logged Out"));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  async register(req, res, next) {
    try {
      const resp = req.body;
      delete resp.confirmPassword;

      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email: resp.email },
      });
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      // Validate required fields
      if (!resp.name || !resp.email || !resp.password || !resp.phonenumber) {
        return res.status(400).json({
          message: "Name, email, password, and phone number are required.",
        });
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(resp.password, salt);

      const data = {
        name: resp.name,
        email: resp.email,
        password: hashedPassword,
        phonenumber: resp.phonenumber,
        classname: resp.classname || "",
        role: resp.role || "student",
      };

      const createdUser = await prisma.user.create({ data });

      // Generate JWT token so user is auto-logged in after registration
      const accessToken = jwt.sign(
        { id: createdUser.id, role: createdUser.role },
        process.env.USER_ACCESS_SECRET,
        { expiresIn: "7d" }
      );

      res.status(201).json({
        success: true,
        message: "User created successfully",
        accessToken,
        user: {
          id: createdUser.id,
          name: createdUser.name,
          email: createdUser.email,
          role: createdUser.role,
        },
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  async sendVerificationCode(req, res, next) {
    try {
      const { email } = req.body;
      if (!email) {
        return res.status(400).json({ success: false, message: "Email is required" });
      }

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        return res.status(404).json({ success: false, message: "User not found" });
      }

      if (user.emailVerified) {
        return res.status(400).json({ success: false, message: "Email already verified" });
      }

      // Generate a random 6-digit verification code
      const code = Math.floor(100000 + Math.random() * 900000).toString();

      // Store the hashed code in the database
      const salt = await bcrypt.genSalt(10);
      const hashedCode = await bcrypt.hash(code, salt);
      await prisma.user.update({
        where: { email },
        data: { verificationCode: hashedCode },
      });

      // In production, send this code via email.
      // For development, log it and return it in the response.
      console.log(`[DEV] Verification code for ${email}: ${code}`);

      res.json({
        success: true,
        message: "Verification code sent to your email",
        devCode: code,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: "Failed to send verification code" });
    }
  },

  async verifyEmail(req, res, next) {
    try {
      const { email, code } = req.body;
      if (!email || !code) {
        return res.status(400).json({ success: false, message: "Email and verification code are required" });
      }

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        return res.status(404).json({ success: false, message: "User not found" });
      }

      if (user.emailVerified) {
        return res.json({ success: true, message: "Email already verified" });
      }

      if (!user.verificationCode) {
        return res.status(400).json({ success: false, message: "No verification code sent. Request a new one." });
      }

      // Compare the provided code with the stored hash
      const isValid = await bcrypt.compare(code, user.verificationCode);
      if (!isValid) {
        return res.status(400).json({ success: false, message: "Invalid verification code" });
      }

      // Mark email as verified and clear the code
      await prisma.user.update({
        where: { email },
        data: { emailVerified: true, verificationCode: null },
      });

      // Generate a new token with updated user info
      const accessToken = jwt.sign(
        { id: user.id, role: user.role },
        process.env.USER_ACCESS_SECRET,
        { expiresIn: "7d" }
      );

      res.json({
        success: true,
        message: "Email verified successfully",
        accessToken,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          emailVerified: true,
        },
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: "Email verification failed" });
    }
  },
};

export default loginController;
