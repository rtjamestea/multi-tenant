'use strict';

module.exports = {
  up: async (queryInterface) => {
    const [app] = await queryInterface.sequelize.query(
      `SELECT id FROM applications WHERE name = 'MyApp';`
    );
    const appId = app[0].id;
    await queryInterface.bulkInsert('roles', [
      { name: 'admin', app_id: appId,createdAt: new Date(), updatedAt: new Date() },
      //{ name: 'user', createdAt: new Date(), updatedAt: new Date() },
    ]);
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('roles', null, {});
  },
};
