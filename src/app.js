// src/app.js
require("dotenv").config();
require('./config/passport'); 
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const routes = require("./routes");
const passport = require("passport");
const authRoutes = require("./routes/auth.routes");
const profileRoutes = require("./routes/profile.routes");
const adminRoutes = require("./routes/admin.routes");

const app = express();
app.use(cors()); 
app.use(bodyParser.json());
app.use(passport.initialize());

//All routes now live under /api
//app.use("/api", routes);
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/admin", adminRoutes);
app.get("/", (req, res) => {
  res.send("Welcome to the API");
});

module.exports = app;


