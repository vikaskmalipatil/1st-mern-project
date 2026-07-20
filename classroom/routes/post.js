const express = require("express");
const router = express.Router();

// GET /posts
router.get("/", (req, res) => {
  res.send("get all posts");
});

// GET /posts/:id
router.get("/:id", (req, res) => {
  res.send("get post by id");
});

// POST /posts
router.post("/", (req, res) => {
  res.send("create post");
});

// DELETE /posts/:id
router.delete("/:id", (req, res) => {
  res.send("delete post");
});

module.exports = router;