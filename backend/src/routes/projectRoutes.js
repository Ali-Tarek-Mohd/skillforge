const express = require("express");
const {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Project CRUD routes protected by authentication
router.get("/projects", protect, getProjects);
router.post("/projects", protect, createProject);
router.put("/projects/:projectId", protect, updateProject);
router.delete("/projects/:projectId", protect, deleteProject);

module.exports = router;