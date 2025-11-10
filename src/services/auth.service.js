// src/services/auth.service.js
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { User } = require("../models");


const ACCESS_EXP = process.env.JWT_ACCESS_EXPIRES_IN || "15m"; // Default to 15 minutes if not set
const REFRESH_EXP = process.env.JWT_REFRESH_EXPIRES_IN || "7d"; // Default to 7 days if not set

async function register(display_name, email, password) {
  const hash = await bcrypt.hash(password, 12);
  return User.create({ display_name, email, password_hash: hash });
}

async function generateTokens(user) {
  const payload = { sub: user.id};
  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: ACCESS_EXP });
  const refreshToken = jwt.sign({ sub: user.id }, process.env.JWT_REFRESH_SECRET, { expiresIn: REFRESH_EXP });
  return { accessToken, refreshToken };
}

async function verifyRefreshToken(token) {
  try {
    const { sub } = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    return User.findByPk(sub);
  } catch {
    return null;
  }
}

// RBAC middleware generator
function permit(...roles) {
  return (req, res, next) => {
    const { role } = req.user;
    if (roles.includes(role)) return next();
    return res.status(403).json({ error: "Forbidden" });
  };
}

module.exports = { register, generateTokens, verifyRefreshToken, permit };
