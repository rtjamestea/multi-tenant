// src/controllers/auth.controller.js
const roleService = require("../services/role.service");


exports.createRole = async (req, res, next) => {  
  try {
    const x = await roleService.createRole(
        req.body.appId, req.body.name, req.body.description
    );
    
  } catch (err) {
    next(err);
  }
};

exports.getRolesByAppId = async (req, res, next) => {  
  try {
    const roles = await roleService.getRolesByAppId(req.params.appId);
    res.json(roles);
  } catch (err) {
    next(err);
  }
};

exports.getRole = async (req, res, next) => {  
  try {
    const role = await roleService.getRole(req.params.name, req.params.appId);
    res.json(role);
  } catch (err) {
    next(err);
  }
};