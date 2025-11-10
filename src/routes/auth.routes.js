// src/routes/auth.routes.js
const express = require("express");
const passport = require("passport");
const router = express.Router();
const controller = require("../controllers/auth.controller");

router.post("/signup", controller.signup);
router.post("/login", controller.login);
router.post("/refresh", controller.refresh);

// OAuth
router.get("/google", passport.authenticate("google", { scope: ["email", "profile"] }));
router.get("/google/callback", controller.oauthCallback("google"));

router.get("/facebook", passport.authenticate("facebook", { scope: ["email"] }));
router.get("/facebook/callback", controller.oauthCallback("facebook"));

module.exports = router;
