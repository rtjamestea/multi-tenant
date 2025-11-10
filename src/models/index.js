// src/models/index.js
const { Sequelize, DataTypes } = require("sequelize");
require('dotenv').config();
const sequelize = new Sequelize(process.env.DB_URL, {});

const models = {
  User: require("./user.model")(sequelize, DataTypes),
  OAuthAccount: require("./oauth.model")(sequelize, DataTypes),
  Role: require("./role.model")(sequelize, DataTypes),
  Application: require("./application.model")(sequelize, DataTypes),
  Tenant: require("./tenant.model")(sequelize, DataTypes),
  UserRole: require("./userrole.model")(sequelize, DataTypes),
  UserTenant: require("./user_tenant.model")(sequelize, DataTypes),
  ActionLog: require('./actionlog.model')(sequelize, DataTypes)
};
//const { User, OAuthAccount, Role, Application, Tenant, UserRole, UserTenant } = models;
// Set up associations
Object.values(models).forEach(model => {
  if (model.associate) {
    model.associate(models);
  }
});

module.exports = {
  sequelize,
  Sequelize,
  ...models
};
