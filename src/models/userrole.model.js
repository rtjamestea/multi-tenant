module.exports = (sequelize, DataTypes) => {
  const UserRole = sequelize.define("UserRole", {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: sequelize.literal("gen_random_uuid()")
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    tenant_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    app_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    role_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    tableName: 'user_roles',
    timestamps: true,
    indexes: [
      {
        name: 'idx_user_roles_user_tenant_app',
        fields: ['user_id', 'tenant_id', 'app_id']
      }
    ]
  });

  UserRole.associate = (models) => {
    UserRole.belongsTo(models.User, { foreignKey: 'user_id', onDelete: 'CASCADE' });
    UserRole.belongsTo(models.Role, { foreignKey: 'role_id', onDelete: 'CASCADE' });
    UserRole.belongsTo(models.Tenant, { foreignKey: 'tenant_id', onDelete: 'CASCADE' });
    UserRole.belongsTo(models.Application, { foreignKey: 'app_id', onDelete: 'CASCADE' });
  };

  return UserRole;
};
