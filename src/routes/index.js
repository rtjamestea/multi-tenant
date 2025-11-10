// src/routes/index.js
const express = require("express");
const passport = require("passport");
const authRoutes = require("./auth.routes");
const profileRoutes = require("./profile.routes");
const adminRoutes = require("./admin.routes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/profile", profileRoutes);
router.use("/admin", adminRoutes);

module.exports = router;
