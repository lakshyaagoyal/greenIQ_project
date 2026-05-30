import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import createError from "http-errors";
import ms from "ms";
import { customResponse } from "../../../utils/Response";

const prisma = new PrismaClient();
const loginController = {
  async login(req, res, next) {
    try {
      const { email, password } = await req.body;
      let user;
      user = await prisma.user.findUniqueOrThrow({
        where: {
          email,
        },
      });

      if (!user) {
        return next(createError.Unauthorized("Verify your Credentials"));
      }
      const isPasswordMatch = await bcrypt.compare(password, user.password);
      if (!isPasswordMatch) {
        return next(createError.Unauthorized("Verify your Credentials1"));
      }

      // generating jwt tokens for the logged in user

      const accessToken = jwt.sign({ id: user.id }, process.env.USER_ACCESS_SECRET);

      res.cookie("accessToken", accessToken, {
        maxAge: ms("30m"),
        httpOnly: true,
      });

      res.json(customResponse(200, { accessToken, user: { id: user.id, name: user.name, email: user.email, role: user.role, classname: user.classname } }));
    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "Internal server error",
      });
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
  // register function

  async register(req, res, next) {
    try {
      // name , password , phonenumber , email -> for register

      const resp = await req.body;
      delete resp.confirmPassword;
      const user = await prisma.user.findUnique({
        where: {
          email: resp.email, // finds the user with the given mail
        },
      });
      if (user) {
        return res.status(400).json({
          message: "User already exists",
        });
      }
      // Validate required fields
      if (!resp.name || !resp.email || !resp.password || !resp.phonenumber) {
        return res.status(400).json({
          message: "Name, email, password, and phone number are required.",
        });
      }

      // normal salting and hashing password

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(resp.password, salt);
      const data = {
        ...resp,
        password: hashedPassword,
      };
      const createduser = await prisma.user.create({
        data,
      });
      res.status(201).json({
        message: "User created successfully",
        createduser,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },
};
export default loginController;
