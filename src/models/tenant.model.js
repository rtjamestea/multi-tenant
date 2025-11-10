module.exports = (sequelize, DataTypes) => {
  const Tenant = sequelize.define("tenant", {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    app_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    name: { type: DataTypes.STRING, unique: true },
    description: { type: DataTypes.STRING, unique: true }
  });

  Tenant.associate = (models) => {
  Tenant.hasMany(models.UserRole, { foreignKey: "tenant_id", onDelete: "CASCADE" });
  Tenant.belongsToMany(models.User, { through: models.UserTenant, foreignKey: "tenant_id" });
};
  // Define the indexes for the Tenant model

  return Tenant;
};
