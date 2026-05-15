const express = require("express");
const {
  getTasksByProject,
  createTask,
  toggleTask,
  deleteTask,
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Task routes linked to projects and protected by authentication
router.get("/projects/:projectId/tasks", protect, getTasksByProject);
router.post("/projects/:projectId/tasks", protect, createTask);

// Individual task actions protected by authentication
router.patch("/tasks/:taskId/toggle", protect, toggleTask);
router.delete("/tasks/:taskId", protect, deleteTask);

module.exports = router;