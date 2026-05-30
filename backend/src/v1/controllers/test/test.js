import { PrismaClient } from "@prisma/client";
import { customResponse } from "../../../utils/Response";

const prisma = new PrismaClient();

const testController = {
  // allows mentor to create a test by providing a particular class, subject, and questions
  async createTest(req, res, next) {
    try {
      const { subjectname, classname, description, title, questions } = req.body;

      // Find the Class by name
      let classRecord = await prisma.class.findFirst({
        where: {
          name: classname,
        },
      });

      // If the class doesn't exist, create a new class
      if (!classRecord) {
        classRecord = await prisma.class.create({
          data: {
            name: classname,
          },
        });
      }

      // Find the Subject by name within the Class
      let subjectRecord = await prisma.subject.findFirst({
        where: {
          name: subjectname,
          classId: classRecord.id,
        },
      });

      // If the subject doesn't exist, create a new subject
      if (!subjectRecord) {
        subjectRecord = await prisma.subject.create({
          data: {
            name: subjectname,
            classId: classRecord.id,
          },
        });
      }

      // Create a new Test with optional questions
      const newTest = await prisma.test.create({
        data: {
          description: description,
          title: title,
          owner: { connect: { id: req.user.id } },
          class: { connect: { id: classRecord.id } },
          subject: { connect: { id: subjectRecord.id } },
          ...(questions && questions.length > 0
            ? {
                questions: {
                  create: questions.map((q, index) => ({
                    question: q.question,
                    options: q.options,
                    correctAnswer: q.correctAnswer,
                    order: index + 1,
                  })),
                },
              }
            : {}),
        },
        include: {
          questions: {
            orderBy: { order: "asc" },
          },
        },
      });

      res.json({
        success: true,
        message: newTest,
      });
    } catch (error) {
      console.error("Error creating test:", error);
      res.json({
        success: false,
        message: error.message,
      });
    }
  },

  // allows mentor to add questions to an existing test
  async addQuestionsToTest(req, res, next) {
    try {
      const { testId, questions } = req.body;

      const test = await prisma.test.findUnique({
        where: { id: testId },
      });

      if (!test) {
        return res.status(404).json({ success: false, message: "Test not found" });
      }

      if (test.mentorId !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: "You can only add questions to your own tests",
        });
      }

      // Get the current highest order value
      const lastQuestion = await prisma.testQuestion.findFirst({
        where: { testId },
        orderBy: { order: "desc" },
      });
      const startOrder = lastQuestion ? lastQuestion.order + 1 : 1;

      const created = await prisma.testQuestion.createMany({
        data: questions.map((q, index) => ({
          testId,
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
          order: startOrder + index,
        })),
      });

      res.status(201).json({
        success: true,
        message: `${created.count} question(s) added successfully`,
      });
    } catch (error) {
      console.error("Error adding questions:", error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },

  // alows to get mentor all the test he/she has created til yet
  async getAllTestsCreatedByUser(req, res, next) {
    try {
      // Get the user's ID from the request (assuming you have a way to identify the user)
      const userId = req.user.id;

      // Find all tests created by the user
      const tests = await prisma.test.findMany({
        where: {
          mentorId: userId,
        },
        include: {
          class: true,
          subject: true,
        },
      });

      res.json({
        success: true,
        message: tests,
      });
    } catch (error) {
      console.error("Error getting tests:", error);
      res.status(500).json({
        success: false,
        message: "Error getting tests.",
      });
    }
  },

  async deleteTest(req, res, next) {
    try {
      const { id } = req.query;

      if (!id) {
        return res.status(400).json({ message: "Test ID is required." });
      }

      const test = await prisma.test.findUnique({
        where: {
          id,
        },
      });

      if (!test) {
        return res.status(404).json({ message: "Test not found." });
      }

      if (req.user.role !== "mentor") {
        return res.status(403).json({
          message: "Access denied. You must be a mentor to delete a test.",
        });
      }

      if (test.mentorId !== req.user.id) {
        return res.status(403).json({
          message:
            "Access denied. You must be the creator of the test to delete it.",
        });
      }

      await prisma.test.delete({
        where: {
          id,
        },
      });

      res.json(customResponse(200, "Test deleted successfully"));
    } catch (err) {
      res.json(customResponse(400, err));
      console.error(err);
    }
  },
  async getUserTestByClass(req, res, next) {
    try {
      const findclassId = await prisma.class.findFirst({
        where: {
          name: req.user.classname,
        },
      });
      let Tests = [];
      if (findclassId) {
        Tests = await prisma.test.findMany({
          where: {
            classId: findclassId.id,
          },
          include: {
            subject: true,
            owner: true,
          },
        });
      }
      if (Tests) {
        res.json({
          success: true,
          message: Tests,
        });
      } else {
        res.json({
          success: false,
          message: [],
        });
      }
    } catch (err) {
      console.log(err);
      res.json({
        success: false,
        message: err,
      });
    }
  },
};

export default testController;
