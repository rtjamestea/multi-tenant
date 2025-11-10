'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const [app] = await queryInterface.sequelize.query(
      `SELECT id FROM applications WHERE name = 'MyApp';`
    );
    const appId = app[0].id;

    await queryInterface.bulkInsert('tenants', [
      { name: 'Tenant A', app_id: appId, createdAt: new Date(), updatedAt: new Date() },
    ]);
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('tenants', null, {});
  },
};
