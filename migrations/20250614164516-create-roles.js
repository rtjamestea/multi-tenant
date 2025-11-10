'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('roles', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      app_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'applications',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      name: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: false
      },
      createdAt: Sequelize.DATE,
      updatedAt: Sequelize.DATE
    });
    await queryInterface.addIndex('roles', ['app_id', 'name'], {
      name: 'idx_roles_app_name'
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('roles');
    await queryInterface.removeIndex('roles', 'idx_roles_app_name');

  }
};
