
const db = require("../models");


async function createRole({ name, description, appId }) {
  const [role, created] = await db.Role.findOrCreate({
    where: { name, app_id: appId },
    defaults: { description }
  });

  if (!created) {
    throw new Error(`Role ${name} already exists for this application`);
  }

  return role;
}

async function getRolesByAppId({ appId }) {
  return db.Role.findAll({
    where: {
      app_id: appId
    }
  });
}

async function getRole({ name, appId }) {
  return db.Role.findOne({
    where: {
      name,
      app_id: appId
    }
  });
}

async function getRoles({ appId }) {
  return db.Role.findAll({
    where: {
      app_id: appId
    }
  });
}

async function deleteRole({ name, appId }) {
  const role = await getRole({ name, appId });
  if (!role) {
    throw new Error(`Role ${name} not found for this application`);
  }

  await role.destroy();
}

module.exports = {
  createRole,
  getRole,
  deleteRole
};

// Note: This service assumes that the Role model is defined in the models directory
// and that it has a foreign key relationship with the Application model via app_id.