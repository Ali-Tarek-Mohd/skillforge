const express = require("express");
const { getHealthStatus } = require("../controllers/healthController");

const router = express.Router();

// Health check route used to test frontend-backend connection.
router.get("/health", getHealthStatus);

module.exports = router;