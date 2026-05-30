import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const testTakingController = {
  /**
   * GET /user/test-taking/:testId/questions
   * Returns all questions for a test (without correct answers).
   */
  async getTestQuestions(req, res, next) {
    try {
      const { testId } = req.params;

      const test = await prisma.test.findUnique({
        where: { id: testId },
        include: {
          questions: {
            orderBy: { order: "asc" },
          },
        },
      });

      if (!test) {
        return res.status(404).json({ success: false, message: "Test not found" });
      }

      // Strip correct answers from the response — students shouldn't see them
      const sanitizedQuestions = test.questions.map((q) => ({
        id: q.id,
        question: q.question,
        options: q.options,
        order: q.order,
      }));

      res.json({
        success: true,
        message: {
          testId: test.id,
          title: test.title,
          description: test.description,
          questions: sanitizedQuestions,
        },
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  /**
   * POST /user/test-taking/:testId/submit
   * Submits answers and returns the score.
   */
  async submitTestAnswers(req, res, next) {
    try {
      const { testId } = req.params;
      const { answers } = req.body;
      const userId = req.user.id;

      const test = await prisma.test.findUnique({
        where: { id: testId },
        include: { questions: true },
      });

      if (!test) {
        return res.status(404).json({ success: false, message: "Test not found" });
      }

      // Build a map of questionId -> correctAnswer
      const correctMap = {};
      test.questions.forEach((q) => {
        correctMap[q.id] = q.correctAnswer;
      });

      // Grade the answers
      let score = 0;
      const gradedAnswers = answers.map((a) => {
        const isCorrect = correctMap[a.questionId] === a.answer;
        if (isCorrect) score++;
        return {
          questionId: a.questionId,
          answer: a.answer,
          isCorrect,
        };
      });

      const total = test.questions.length;

      // Save the attempt
      const attempt = await prisma.testAttempt.create({
        data: {
          testId,
          userId,
          score,
          total,
          answers: gradedAnswers,
        },
      });

      res.status(201).json({
        success: true,
        message: {
          attemptId: attempt.id,
          score,
          total,
          answers: gradedAnswers,
        },
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  /**
   * GET /user/test-taking/:testId/attempts
   * Returns the user's past attempts for a test.
   */
  async getUserAttempts(req, res, next) {
    try {
      const { testId } = req.params;
      const userId = req.user.id;

      const attempts = await prisma.testAttempt.findMany({
        where: { testId, userId },
        orderBy: { completedAt: "desc" },
      });

      res.json({
        success: true,
        message: attempts,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },
};

export default testTakingController;
