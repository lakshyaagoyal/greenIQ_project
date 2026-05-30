import { z } from "zod";

export const createQuestionSchema = z.object({
  text: z.string().min(1, "Question text is required"),
});

export const answerQuestionSchema = z.object({
  text: z.string().min(1, "Answer text is required"),
  questionId: z.union([z.string(), z.number()]),
});

export const deleteQuestionParamsSchema = z.object({
  id: z.string().min(1, "Question ID is required"),
});

export const createCourseSchema = z.object({
  className: z.string().min(1, "Class name is required"),
  courseName: z.string().min(2, "Course name must be at least 2 characters"),
  courseDescription: z.string().min(2, "Description must be at least 2 characters"),
  courseImg: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});
