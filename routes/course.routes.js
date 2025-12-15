import express from "express";
import { createCourse,
         getCourses,
         getCourseById,
         updateCourse,
         deleteCourse,
         enrollStudent
 } from "../controllers/course.controller.js";
import protect from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/role.middleware.js";

 const router = express.Router()

router.post("/", protect, authorize("admin","instructor"), createCourse);
router.get("/", protect, getCourses);
router.get("/:id", protect, getCourseById);
router.put("/:id", protect, authorize("admin","instructor"), updateCourse);
router.delete("/:id", protect, authorize("admin","instructor"), deleteCourse);

router.post("/enroll", protect, authorize("admin","instructor"), enrollStudent);

export default router;