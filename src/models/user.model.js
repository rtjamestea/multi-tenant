module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("user", {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    display_name: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING, unique: true },
    password_hash: DataTypes.STRING,
    login_attempts: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    locked_until: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  });

  User.associate = (models) => {
    User.belongsToMany(models.Role, { through: models.UserRole, foreignKey: "user_id" });
    User.hasMany(models.UserRole, { foreignKey: "user_id", onDelete: "CASCADE" });
    User.belongsToMany(models.Tenant, { through: models.UserTenant, foreignKey: "user_id" });
    User.hasMany(models.OAuthAccount, { foreignKey: "userId", onDelete: "CASCADE" });
  };

  return User;
};
