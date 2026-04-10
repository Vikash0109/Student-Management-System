const express = require("express");
const {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.route("/").post(createStudent).get(getStudents);
router.route("/:id").put(updateStudent).delete(deleteStudent);

module.exports = router;
