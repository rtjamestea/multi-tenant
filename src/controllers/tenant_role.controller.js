// src/controllers/auth.controller.js
const roleService = require("../services/role.service");
const rbac = require("../services/rbac.service");


exports.assignRole = async (req, res, next) => {  
  try {
    const x = await rbac.assignUserRole(
        req.body.userId, req.body.tenantId, req.body.appId, req.body.roleId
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
