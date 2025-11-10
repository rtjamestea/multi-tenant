module.exports = (sequelize, DataTypes) => {
  const Application = sequelize.define("application", {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    name: { type: DataTypes.STRING, unique: true },
    description: { type: DataTypes.STRING, unique: true }
  });

  Application.associate = (models) => {
    Application.hasMany(models.Role, { foreignKey: "app_id", onDelete: "CASCADE" });
  };

  return Application;
};
