import express from "express";
import facultyController from "../controllers/faculty/faculty";
import Auth from "../middlewares/Auth.middleware";

const router = express.Router();

// Public routes
router.get("/", facultyController.getAllFaculty);
router.get("/:id", facultyController.getFacultyById);

// Protected routes (admin only)
router.post("/", Auth, facultyController.createFaculty);
router.put("/:id", Auth, facultyController.updateFaculty);
router.delete("/:id", Auth, facultyController.deleteFaculty);

export default router;
