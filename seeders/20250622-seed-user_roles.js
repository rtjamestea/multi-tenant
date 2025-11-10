'use strict';

module.exports = {
  up: async (queryInterface) => {
    const [app] = await queryInterface.sequelize.query(
      `SELECT id FROM applications WHERE name = 'MyApp';`
    );
    if (!app.length) throw new Error("No application found with name 'MyApp'");
    const appId = app[0].id;

    const [users] = await queryInterface.sequelize.query(`SELECT id FROM users;`);
    if (users.length < 2) throw new Error("Not enough users in the database");

    const [roles] = await queryInterface.sequelize.query(`SELECT id, name FROM roles;`);
    const adminRole = roles.find((r) => r.name === 'admin');
    //const userRole = roles.find((r) => r.name === 'user');
    if (!adminRole) throw new Error("Required roles not found");

    const [tenants] = await queryInterface.sequelize.query(`SELECT id FROM tenants;`);
    if (!tenants.length) throw new Error("No tenants found");
    const tenantId = tenants[0].id;

    await queryInterface.bulkInsert('user_roles', [
      {
        user_id: users[0].id,
        app_id: appId,
        role_id: adminRole.id,
        tenant_id: tenantId,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      // {
      //   user_id: users[1].id,
      //   app_id: appId, // fixed typo here
      //   role_id: userRole.id,
      //   tenant_id: tenantId,
      //   createdAt: new Date(),
      //   updatedAt: new Date(),
      // },
    ]);
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('user_roles', null, {});
  },
};