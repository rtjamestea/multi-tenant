'use strict';

const bcrypt = require('bcrypt');

module.exports = {
  up: async (queryInterface) => {
    const password = await bcrypt.hash('Password123!', 12);
    await queryInterface.bulkInsert('users', [
      {
        display_name: 'Alice',
        email: 'alice@example.com',
        password_hash: password,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        display_name: 'Bob',
        email: 'bob@example.com',
        password_hash: password,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('users', null, {});
  },
};
