import Course from "../models/course.js";
import Student from "../models/student.js";

export const createCourse = async (req, res) => {
  try {
    const course = await Course.create({
      ...req.body,
      instructor: req.user._id
    });

    res.status(201).json({
      success: true,
      data: course
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate("instructor", "name email role")
      .populate("students", "firstName lastName studentID");

    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const getCourseById  = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate("instructor", "name email role")
      .populate("students", "firstName lastName studentID");

    res.status(200).json({
      success: true,
      data: course
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
        req.params.id,
    req.body,
    { new: true, runValidators: true }
     )
     if (!course) {
     return res.status(404).json({ success: false, message: "Course not found" });
    }
    res.status(200).json({
      success: true,
      data: course
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


export const deleteCourse  = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id)
     if (!course) {
     return res.status(404).json({ success: false, message: "Course not found" });
    }
    res.status(200).json({
      success: true,
      data: course
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

export const enrollStudent = async (req, res) => {
  try {
    const { courseId, studentId } = req.body;

    const course = await Course.findById(courseId);
    const student = await Student.findById(studentId);

    if (!course || !student) {
      return res.status(404).json({ success: false, message: "Course or Student not found" });
    }

   
    if (!course.students.includes(studentId)) {
      course.students.push(studentId);
      await course.save();
    }

    
    if (!student.enrolledCourses.includes(courseId)) {
      student.enrolledCourses.push(courseId);
      await student.save();
    }

    res.status(200).json({ success: true, data: course });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

