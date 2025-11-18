const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, (req, res) => {
  res.json({ message: `Welcome to Dashboard, user ID: ${req.user.id}` });
});

module.exports = router;
