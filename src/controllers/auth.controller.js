// src/controllers/auth.controller.js

const passport = require("passport");
const { register, generateTokens, verifyRefreshToken } = require("../services/auth.service");
const validatePassword = require('../utils/validatePassword');

exports.signup = async (req, res, next) => {
  const { isValid, errors } = validatePassword(req.body.password);
  if (!isValid) {
    return res.status(400).json({ errors });
  }

  try {
    const user = await register(req.body.display_name, req.body.email, req.body.password);
    const tokens = await generateTokens(user);
    res.json(tokens);
  } catch (err) {
    next(err);
  }
};0

exports.login = (req, res, next) => {
  passport.authenticate('local', { session: false }, async (err, user) => {
    if (err) {      
      console.error("Passport error:", err);
    }
    if (!user) {      
      console.warn("No user found for credentials:", req.body.email);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const tokens = await generateTokens(user);
    res.json(tokens);
  })(req, res, next);
};

exports.oauthCallback = (provider) => (req, res, next) => {
  passport.authenticate(provider, { session: false }, async (err, user) => {
    if (err || !user) return res.redirect(`/login?error=oauth_failed`);
    const tokens = await generateTokens(user);
    res.redirect(`${process.env.APP_URL}/oauth/success?t=${tokens.accessToken}&r=${tokens.refreshToken}`);
  })(req, res, next);
};

exports.refresh = async (req, res, next) => {
  const user = await verifyRefreshToken(req.body.refreshToken);
  if (!user) return res.status(401).json({ error: "Invalid refresh token" });
  const tokens = await generateTokens(user);
  res.json(tokens);
};
