// src/middlewares/auth.middleware.js
const jwt = require("jsonwebtoken");
const { User, Role } = require("../models");

exports.authenticate = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(payload.sub, {
      include: Role,
    });
    if (!user) return res.status(401).json({ error: "User not found" });

    req.user = {
      id: user.id,
      email: user.email,
      roles: user.roles.map((r) => r.name),
    };
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

exports.permit = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user?.roles?.some((r) => allowedRoles.includes(r))) {
      return res.status(403).json({ error: "Forbidden" });
    }
    next();
  };
};

exports.onlySelf = () => {
  return (req, res, next) => {
    const { userId } = req.params;
    if (req.user.id !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    next();
  };
};
