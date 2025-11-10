// src/routes/admin.routes.js
const express = require("express");
const passport = require("passport");
const { authenticate, permit } = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/dashboard", authenticate, permit("admin"), (req, res) => {
  res.json({ message: "Welcome Admin" });
});
router.get("/dashboard", authenticate, permit("admin"), (req, res) => {
  res.json({ message: "Welcome Admin" });
});
module.exports = router;
