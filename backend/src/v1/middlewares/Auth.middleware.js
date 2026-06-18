import createError from "http-errors";
import jwt from "jsonwebtoken";
import prisma from "../../prisma/index";

// all the request made from the frontend will have the access token as header and will be authenticated here

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "Unauthorized. Please log in." });
  }

  /* 0th index is "Bearer" and 1st index is the " JWT Token" */
  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Unauthorized. Token missing." });
  }

  try {
    const decoded = jwt.verify(token, process.env.USER_ACCESS_SECRET);
    const userId = typeof decoded === "string" ? decoded : decoded.id;
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      return res.status(401).json({ message: "Unauthorized. User not found." });
    }
    req.user = user;
    next();
  } catch (err) {
    console.log("Auth middleware error:", err.message);
    return res.status(401).json({ message: "Unauthorized. Invalid token." });
  }
};

export default authMiddleware;
