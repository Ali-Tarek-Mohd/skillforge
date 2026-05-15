const express = require("express");
const {
  getUsers,
  createUser,
} = require("../controllers/userController");

const router = express.Router();

// Temporary user routes until authentication is added.
router.get("/users", getUsers);
router.post("/users", createUser);

module.exports = router;