import Student from "../models/student.js";


export const createStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body)
    res.status(201).json({
      success: true,
      data: student
    });

    } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
export const getStudents = async (req, res) => {
  try {
    let { page = 1, limit = 10, search = "" } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const query = {
      $or: [
        { firstName: { $regex: search, $options: "i" } },
        { lastName: { $regex: search, $options: "i" } },
        { studentID: { $regex: search, $options: "i" } },
        { department: { $regex: search, $options: "i" } }
      ]
    };

    const students = await Student.find(query)
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Student.countDocuments(query);

    res.status(200).json({
      success: true,
      page,
      totalPages: Math.ceil(total / limit),
      totalResults: total,
      data: students
    });
  } catch (error) {
    res.status(500);
    throw new Error(error.message);
  }
};
export const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id)
        if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }
    res.status(201).json({
      success: true,
      data: student
    });

    } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
export const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
        if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }
    res.status(201).json({
      success: true,
      data: student
    });

    } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
export const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id)
        if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }
    res.status(201).json({
      success: true,
      data: student
    });

    } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


