const Task = require("../models/Task");
const Student = require("../models/Student");

const createTask = async (req, res) => {
  try {
    const { title, description, studentId } = req.body;

    if (!title || !description || !studentId) {
      return res
        .status(400)
        .json({ message: "Title, description and studentId are required" });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const task = await Task.create({
      title,
      description,
      student: studentId,
      status: "pending",
    });

    return res.status(201).json({ message: "Task assigned", task });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getTasks = async (_req, res) => {
  try {
    const tasks = await Task.find()
      .populate("student", "name className")
      .sort({ createdAt: -1 });

    return res.status(200).json(tasks);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, studentId, status } = req.body;

    const payload = {
      title,
      description,
      status,
    };

    if (studentId) {
      const student = await Student.findById(studentId);
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }
      payload.student = studentId;
    }

    const task = await Task.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    }).populate("student", "name className");

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ message: "Task updated", task });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const markTaskCompleted = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findByIdAndUpdate(
      id,
      { status: "completed" },
      { new: true }
    ).populate("student", "name className");

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ message: "Task marked completed", task });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ message: "Task deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  markTaskCompleted,
  deleteTask,
};
