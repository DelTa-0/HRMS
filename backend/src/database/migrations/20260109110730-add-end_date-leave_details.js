'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
      await queryInterface.addColumn("leave_details", "end_date", {
        type: Sequelize.DATE,
        allowNull: true
      });
    },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn("leave_details", "end_leave_date")
  }
};
