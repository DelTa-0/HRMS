'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
      await queryInterface.addColumn("users", "leave_balance", {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue:15
      });
    },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn("users", "leave_balance")
  }
};
