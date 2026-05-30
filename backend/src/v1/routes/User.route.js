import express from "express";
import {
  meetController,
  userController,
  testController,
  courseController,
  materialController,
  virtualMentor,
} from "../controllers";
import authMiddleware from "../middlewares/Auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import {
  createMaterialSchema,
  getMaterialsSchema,
} from "../validators/material.validator";
import { createTestSchema, deleteTestSchema, submitTestAnswersSchema, addQuestionsSchema } from "../validators/test.validator";
import { createCourseSchema } from "../validators/user.validator";
import { bookMeetingSchema, confirmMeetingSchema } from "../validators/meeting.validator";
import { createQuestionSchema, answerQuestionSchema, deleteQuestionParamsSchema } from "../validators/user.validator";

const router = express.Router();
router.post(
  "/create-material",
  authMiddleware,
  validate(createMaterialSchema),
  materialController.createMaterialsMentor
);
router.get(
  "/get-materials",
  authMiddleware,
  validate(getMaterialsSchema),
  materialController.getMaterialByClass
);
router.post("/create-test", authMiddleware, validate(createTestSchema), testController.createTest);
router.post("/add-questions", authMiddleware, validate(addQuestionsSchema), testController.addQuestionsToTest);
router.post("/create-course", authMiddleware, validate(createCourseSchema), courseController.creatCourse);
router.get(
  "/get-test",
  authMiddleware,
  testController.getAllTestsCreatedByUser
);
router.get("/get-subjects", authMiddleware, materialController.getallSubjects);
router.delete("/delete-test", authMiddleware, validate(deleteTestSchema, "query"), testController.deleteTest);
router.get("/get-my-test", authMiddleware, testController.getUserTestByClass);
router.get("/user-details", authMiddleware, userController.userDetails);
router.post("/book-meeting", authMiddleware, validate(bookMeetingSchema), meetController.bookMeeting);
router.get("/get-meetings", authMiddleware, meetController.getMeetings);
router.get("/my-meetings", authMiddleware, meetController.showbookedMeetings);
router.get("/mentors", authMiddleware, meetController.getmentorsinfo);
router.post("/confirm-meeting", authMiddleware, validate(confirmMeetingSchema), meetController.confirmMeeting);
router.post("/create-question", authMiddleware, validate(createQuestionSchema), userController.createQuestion);
router.post("/answer-question", authMiddleware, validate(answerQuestionSchema), userController.answerQuestion);
router.get("/user-questions", authMiddleware, userController.getQuestionOfUser);
router.get("/get-allquestions", userController.getAllQuestionandAnswer);
router.delete(
  "/delete-question/:id",
  authMiddleware,
  validate(deleteQuestionParamsSchema, "params"),
  userController.deleteQuestion
);
router.get("/get-course", authMiddleware, courseController.getcourse);
router.get("/get-material", authMiddleware, materialController.getmaterials);
router.post("/open-ai", authMiddleware, virtualMentor.openAianswer);

export default router;
