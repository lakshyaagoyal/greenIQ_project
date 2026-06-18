import { PrismaClient } from "@prisma/client";
import createError from "http-errors";
import { customResponse } from "../../../utils/Response";

const prisma = new PrismaClient();

const noticesController = {
  // Public endpoint - no auth required
  async getNoticesPublic(req, res, next) {
    try {
      const { type, priority, page = 1, limit = 50 } = req.query;
      const where = { published: true };
      if (type) where.type = type;
      if (priority) where.priority = priority;

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const [notices, total] = await Promise.all([
        prisma.notice.findMany({
          where,
          orderBy: [{ priority: "asc" }, { createdAt: "desc" }],
          skip,
          take: parseInt(limit),
        }),
        prisma.notice.count({ where }),
      ]);

      res.json(customResponse(200, {
        notices,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit)),
        },
      }));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Get notices with filters (authenticated)
  async getNotices(req, res, next) {
    try {
      const { type, priority, classId, targetRole } = req.query;
      const where = { published: true };

      if (type) where.type = type;
      if (priority) where.priority = priority;
      if (classId) where.classId = classId;
      if (targetRole) where.targetRole = targetRole;

      // For students, also show notices targeted at "all" or "student"
      if (req.user.role === "student") {
        where.OR = [
          { targetRole: "all" },
          { targetRole: "student" },
          { classId: req.user.classname || undefined },
        ].filter(c => c.classId || c.targetRole);
        delete where.targetRole;
      }

      const notices = await prisma.notice.findMany({
        where,
        orderBy: [{ priority: "asc" }, { createdAt: "desc" }],
        take: 50,
      });

      res.json(customResponse(200, notices));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Create a new notice
  async createNotice(req, res, next) {
    try {
      const { title, content, type, priority, classId, targetRole, attachments, published } = req.body;

      if (!title || !content) {
        return res.status(400).json({ message: "title and content are required" });
      }

      const notice = await prisma.notice.create({
        data: {
          title,
          content,
          type: type || "GENERAL",
          priority: priority || "NORMAL",
          classId: classId || null,
          targetRole: targetRole || "all",
          authorId: req.user.id,
          author: req.user.name,
          attachments: attachments || null,
          published: published !== undefined ? published : true,
        },
      });

      res.status(201).json(customResponse(201, notice));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Update a notice
  async updateNotice(req, res, next) {
    try {
      const { id } = req.params;
      const { title, content, type, priority, classId, targetRole, attachments, published } = req.body;

      const data = {};
      if (title !== undefined) data.title = title;
      if (content !== undefined) data.content = content;
      if (type) data.type = type;
      if (priority) data.priority = priority;
      if (classId !== undefined) data.classId = classId;
      if (targetRole) data.targetRole = targetRole;
      if (attachments !== undefined) data.attachments = attachments;
      if (published !== undefined) data.published = published;

      const notice = await prisma.notice.update({ where: { id }, data });
      res.json(customResponse(200, notice));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Delete a notice
  async deleteNotice(req, res, next) {
    try {
      const { id } = req.params;
      await prisma.notice.delete({ where: { id } });
      res.json(customResponse(200, { message: "Notice deleted successfully" }));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },

  // Get notice categories/stats
  async getNoticeStats(req, res, next) {
    try {
      const total = await prisma.notice.count();
      const byType = await prisma.notice.groupBy({
        by: ["type"],
        _count: { id: true },
      });
      const byPriority = await prisma.notice.groupBy({
        by: ["priority"],
        _count: { id: true },
      });

      res.json(customResponse(200, {
        total,
        byType: byType.map(t => ({ type: t.type, count: t._count.id })),
        byPriority: byPriority.map(p => ({ priority: p.priority, count: p._count.id })),
      }));
    } catch (err) {
      console.error(err);
      return next(createError.InternalServerError());
    }
  },
};

export default noticesController;
