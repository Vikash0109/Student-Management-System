const express = require("express");
const {
  createTask,
  getTasks,
  updateTask,
  markTaskCompleted,
  deleteTask,
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.route("/").post(createTask).get(getTasks);
router.route("/:id").put(updateTask).delete(deleteTask);
router.patch("/:id/complete", markTaskCompleted);

module.exports = router;
