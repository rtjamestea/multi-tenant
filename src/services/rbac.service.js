
const {UserRole} = require("../models");


async function checkRole({ userId, tenantId, appId, roleId }) {
  // Example: UserRole count using raw SQL vs Sequelize
// ✅ Raw SQL

    const [result] = await sequelize.query(`
    SELECT COUNT(*) AS count
    FROM user_roles
    WHERE user_id = :userId
      AND tenant_id = :tenantId
      AND app_id = :appId
      AND role_id = :roleId
  `, {
    replacements: { userId, tenantId, appId, roleId },
    type: sequelize.QueryTypes.SELECT
  });  

    const count = parseInt(result.count);
}

async function userHasRole({ userId, tenantId, appId, roleName }) {
  const role = await UserRole.findOne({
    where: {
      user_id: userId,
      tenant_id: tenantId
    },
    include: {
      model: Role,
      where: {
        app_id: appId,
        name: roleName
      }
    }
  });

  return !!role;
}

async function assignUserRole({ userId, tenantId, appId, roleId}) {
  UserRole.create({
    user_id: userId,
    tenant_id: tenantId,
    app_id: appId,
    role_id: roleId
  });
}


async function assignUserRoles({ userId, tenantId, appId, roleIds }) {
  UserRole.bulkCreate(roleIds.map(roleId => ({
    user_id: userId,
    tenant_id: tenantId,
    app_id: appId,
    role_id: roleId
  })));
}

async function deleteUserRoles({ userId, tenantId }) {
  await UserRole.destroy({
    where: {
      user_id: userId,
      tenant_id: tenantId
    }
  });
}

async function deleteUserRole({ userId, tenantId, appId, roleId }) {
  await UserRole.destroy({
    where: {
      user_id: userId,
      tenant_id: tenantId,
      app_id: appId,
      role_id: roleId
    }
  });
}
const db = require('../models'); // Adjust the path as necessary

async function getUserRoles({ userId, tenantId, appId }) {
  return db.UserRole.findAll({
    where: {
      user_id: userId,
      tenant_id: tenantId,
      app_id: appId
    }
  });
}

module.exports = {
  checkRole,
  userHasRole,
  assignUserRole,
  assignUserRoles,
  deleteUserRoles,
  deleteUserRole,
  getUserRoles
};