'use strict';

module.exports = {
  up: async (queryInterface) => {
    const [app] = await queryInterface.sequelize.query(
      `SELECT id FROM applications WHERE name = 'MyApp';`
    );
    const appId = app[0].id;
    const [users] = await queryInterface.sequelize.query(`SELECT id FROM users;`);
    const [tenants] = await queryInterface.sequelize.query(`SELECT id FROM tenants;`);
    const tenantId = tenants[0].id;

    await queryInterface.bulkInsert('user_tenants', [
      {
        user_id: users[0].id,
        app_id: appId,
        tenant_id: tenantId,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        user_id: users[1].id,
        app_id: appId,
        tenant_id: tenantId,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('user_tenants', null, {});
  },
};
