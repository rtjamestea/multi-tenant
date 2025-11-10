'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('oauth_accounts', {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        defaultValue: Sequelize.literal('gen_random_uuid()')
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false
      },
      provider: {
        type: Sequelize.STRING,
        allowNull: false
      },
      provider_id: {
        type: Sequelize.STRING,
        allowNull: false
      },
      refresh_token: Sequelize.STRING,
      createdAt: Sequelize.DATE,
      updatedAt: Sequelize.DATE
    });

    // Foreign key constraint
    await queryInterface.addConstraint('oauth_accounts', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_oauth_user_id',
      references: {
        table: 'users',
        field: 'id'
      },
      onDelete: 'CASCADE'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('oauth_accounts');
  }
};
