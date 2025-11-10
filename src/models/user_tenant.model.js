// src/models/user_tenant.model.js

module.exports = (sequelize, DataTypes) => {
  const UserTenant = sequelize.define("UserTenant", {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: sequelize.literal("gen_random_uuid()")
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    app_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    tenant_id: {
      type: DataTypes.UUID,
      allowNull: false
    }
  }, {
    tableName: "user_tenants",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["user_id", "tenant_id"]
      }
    ]
  });

  UserTenant.associate = (models) => {
    UserTenant.belongsTo(models.User, { foreignKey: "user_id", onDelete: "CASCADE" });
    UserTenant.belongsTo(models.Tenant, { foreignKey: "tenant_id", onDelete: "CASCADE" });
  };

  return UserTenant;
};
