const express = require("express");
const router = express.Router();

// GET /users
router.get("/", (req, res) => {
  res.send("get all users");
});

// GET /users/:id
router.get("/:id", (req, res) => {
  res.send("get user by id");
});

// POST /users
router.post("/", (req, res) => {
  res.send("create user");
});

// DELETE /users/:id
router.delete("/:id", (req, res) => {
  res.send("delete user");
});

module.exports = router;