'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
      await queryInterface.removeColumn("leave_details", "leave_balance");
    },

  async down (queryInterface, Sequelize) {
    await queryInterface.addColumn("leave_details", "leave_balance", {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue:15
      });
    },
};
