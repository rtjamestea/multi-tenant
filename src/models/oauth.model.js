// src/models/oauth.model.js
module.exports = (sequelize, DataTypes) => {
  const OAuthAccount = sequelize.define("oauth_account", {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    provider: { type: DataTypes.STRING, allowNull: false },
    providerUserId: { type: DataTypes.STRING, allowNull: false },
    refreshToken: DataTypes.STRING
  });
  OAuthAccount.associate = (models) => {
    OAuthAccount.belongsTo(models.User, { foreignKey: "userId" });
  };
  return OAuthAccount;
};