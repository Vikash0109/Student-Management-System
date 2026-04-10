const Student = require("../models/Student");

const createStudent = async (req, res) => {
  try {
    const { name, className } = req.body;

    if (!name || !className) {
      return res.status(400).json({ message: "Name and className are required" });
    }

    const student = await Student.create({ name, className });
    return res.status(201).json({ message: "Student added", student });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getStudents = async (_req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json(students);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, className } = req.body;

    const student = await Student.findByIdAndUpdate(
      id,
      { name, className },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({ message: "Student updated", student });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByIdAndDelete(id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({ message: "Student deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent,
};
