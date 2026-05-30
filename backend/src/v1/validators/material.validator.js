import { z } from "zod";

export const createMaterialSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  content: z.string().min(2, "Content must be at least 2 characters"),
  classname: z.string().min(1, "Class name is required"),
  subjectname: z.string().min(1, "Subject name is required"),
});

export const getMaterialsSchema = z.object({
  classId: z.string().min(1, "Class ID is required"),
  subjectId: z.string().min(1, "Subject ID is required"),
});
