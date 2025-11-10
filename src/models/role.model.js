module.exports = (sequelize, DataTypes) => {
  const Role = sequelize.define("role", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    app_id: { type: DataTypes.UUID, allowNull: false },
    name: { type: DataTypes.STRING, unique: true },
    timestamps: true,
    indexes: [
      {
        name: 'idx_roles_app_name',
        fields: ['app_id', 'name']
      }
    ]
  });

  Role.associate = (models) => {
    Role.belongsToMany(models.User, { through: models.UserRole, foreignKey: "role_id" });
    Role.belongsTo(models.Application, { foreignKey: "app_id", onDelete: "CASCADE" });
  };  

  return Role;
};
