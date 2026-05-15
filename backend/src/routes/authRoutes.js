const express = require("express");
const {
  registerUser,
  loginUser,
  getCurrentUser,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Public auth routes
router.post("/auth/register", registerUser);
router.post("/auth/login", loginUser);

// Protected auth route
router.get("/auth/me", protect, getCurrentUser);

module.exports = router;