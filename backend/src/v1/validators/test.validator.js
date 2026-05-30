import { z } from "zod";

const questionSchema = z.object({
  question: z.string().min(1, "Question text is required"),
  options: z.array(z.string()).min(2, "At least 2 options required"),
  correctAnswer: z.string().min(1, "Correct answer is required"),
});

export const createTestSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  description: z.string().min(2, "Description must be at least 2 characters"),
  subjectname: z.string().min(1, "Subject name is required"),
  classname: z.string().min(1, "Class name is required"),
  questions: z.array(questionSchema).optional(),
});

const addQuestionsBodySchema = z.object({
  testId: z.string().min(1, "Test ID is required"),
  questions: z
    .array(questionSchema)
    .min(1, "At least one question is required"),
});

export const addQuestionsSchema = addQuestionsBodySchema;

export const deleteTestSchema = z.object({
  id: z.string().min(1, "Test ID is required"),
});

export const submitTestAnswersSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1),
        answer: z.string(),
      })
    )
    .min(1, "At least one answer is required"),
});
