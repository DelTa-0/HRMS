'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('leave_details', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },

      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },

      leave_date: {
        type: Sequelize.DATE,
        allowNull: false
      },

      leave_reason: {
        type: Sequelize.STRING,
        allowNull: true
      },

      leave_balance: {
        type: Sequelize.INTEGER,
        allowNull: false
      },

      leave_status: {
        type: Sequelize.ENUM("APPROVED", "REJECTED"),
        allowNull: false,
        defaultValue: "APPROVED",
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW')
      },

      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW')
      }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('leave_details');
  }
};
