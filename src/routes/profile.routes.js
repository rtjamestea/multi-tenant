// src/routes/profile.routes.js
const express = require("express");
const passport = require("passport");
const bcrypt = require("bcrypt");
const { User } = require("../models");
const { authenticate } = require("../middlewares/auth.middleware");

const router = express.Router();

router.put("/", authenticate, async (req, res) => {
  const { password } = req.body;
  if (!password || password.length < 8) {
    return res.status(400).json({ error: "Invalid password" });
  }
  const hash = await bcrypt.hash(password, 12);
  await User.update({ password_hash: hash }, { where: { id: req.user.id } });
  res.json({ message: "Password updated" });
});

module.exports = router;
