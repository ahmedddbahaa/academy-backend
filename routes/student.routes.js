import express from "express";
import { createStudent,
         getStudents,
         getStudentById,
         updateStudent,
         deleteStudent

 } from "../controllers/student.controller.js";
 import protect from "../middlewares/auth.middleware.js";
 import authorize from "../middlewares/role.middleware.js";

const router = express.Router()

router.post("/", protect, authorize("admin"), createStudent);
router.get("/", protect, getStudents);
router.get("/:id", protect, getStudentById);
router.put("/:id", protect, authorize("admin"), updateStudent);
router.delete("/:id", protect, authorize("admin"), deleteStudent);


export default router;
