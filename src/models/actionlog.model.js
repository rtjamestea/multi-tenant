module.exports = (sequelize, DataTypes) => {
  const ActionLog = sequelize.define('ActionLog', {
    userId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    action: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    ip: {
      type: DataTypes.STRING,
    },
    userAgent: {
      type: DataTypes.STRING,
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
  });

  ActionLog.associate = (models) => {
    ActionLog.belongsTo(models.User, { foreignKey: 'userId' });
  };

  return ActionLog;
};


// Use this anywhere to log:

// const { ActionLog } = require('../models');

// await ActionLog.create({
//   userId: req.user.id,
//   action: 'password_changed',
//   ip: req.ip,
//   userAgent: req.headers['user-agent'],
//   metadata: JSON.stringify({ method: req.method })
// });
