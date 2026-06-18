import { PrismaClient } from "@prisma/client";
import { customResponse } from "../../../utils/Response";

const prisma = new PrismaClient();

const facultyController = {
  // ============ GET ALL FACULTY ============
  async getAllFaculty(req, res, next) {
    try {
      const { department, search, page = 1, limit = 50 } = req.query;
      const where = { isActive: true };
      if (department) where.department = department;
      if (search) {
        where.OR = [
          { name: { contains: search } },
          { department: { contains: search } },
          { designation: { contains: search } },
          { email: { contains: search } },
        ];
      }

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const [faculty, total] = await Promise.all([
        prisma.faculty.findMany({
          where,
          skip,
          take: parseInt(limit),
          orderBy: { createdAt: "desc" },
        }),
        prisma.faculty.count({ where }),
      ]);

      res.json(customResponse(200, {
        faculty,
        pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / parseInt(limit)) },
      }));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  // ============ GET SINGLE FACULTY ============
  async getFacultyById(req, res, next) {
    try {
      const { id } = req.params;
      const faculty = await prisma.faculty.findUnique({ where: { id } });
      if (!faculty) return res.status(404).json(customResponse(404, "Faculty not found"));
      res.json(customResponse(200, faculty));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  // ============ CREATE FACULTY ============
  async createFaculty(req, res, next) {
    try {
      const { name, email, phone, department, designation, education, bio, image, courses, students, expertise } = req.body;
      
      const existing = await prisma.faculty.findUnique({ where: { email } });
      if (existing) return res.status(400).json(customResponse(400, "Faculty with this email already exists"));

      const faculty = await prisma.faculty.create({
        data: { name, email, phone, department, designation, education, bio, image, courses: courses || 0, students: students || 0, expertise },
      });

      await prisma.activityLog.create({
        data: { userId: req.user.id, action: "CREATE_FACULTY", resource: `Faculty:${faculty.id}`, details: `Created faculty: ${name}` },
      });

      res.status(201).json(customResponse(201, faculty));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  // ============ UPDATE FACULTY ============
  async updateFaculty(req, res, next) {
    try {
      const { id } = req.params;
      const { name, email, phone, department, designation, education, bio, image, courses, students, expertise, isActive } = req.body;
      
      const data = {};
      if (name !== undefined) data.name = name;
      if (email !== undefined) data.email = email;
      if (phone !== undefined) data.phone = phone;
      if (department !== undefined) data.department = department;
      if (designation !== undefined) data.designation = designation;
      if (education !== undefined) data.education = education;
      if (bio !== undefined) data.bio = bio;
      if (image !== undefined) data.image = image;
      if (courses !== undefined) data.courses = courses;
      if (students !== undefined) data.students = students;
      if (expertise !== undefined) data.expertise = expertise;
      if (isActive !== undefined) data.isActive = isActive;

      const faculty = await prisma.faculty.update({ where: { id }, data });

      await prisma.activityLog.create({
        data: { userId: req.user.id, action: "UPDATE_FACULTY", resource: `Faculty:${id}`, details: `Updated faculty: ${name || id}` },
      });

      res.json(customResponse(200, faculty));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },

  // ============ DELETE FACULTY ============
  async deleteFaculty(req, res, next) {
    try {
      const { id } = req.params;
      await prisma.faculty.delete({ where: { id } });

      await prisma.activityLog.create({
        data: { userId: req.user.id, action: "DELETE_FACULTY", resource: `Faculty:${id}`, details: `Deleted faculty ${id}` },
      });

      res.json(customResponse(200, "Faculty deleted successfully"));
    } catch (err) {
      console.error(err);
      res.status(500).json(customResponse(500, "Internal server error"));
    }
  },
};

export default facultyController;
