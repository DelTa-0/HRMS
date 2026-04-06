'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
      await queryInterface.removeColumn("attendence", "leave_detail_id");
    },

  async down (queryInterface, Sequelize) {
    await queryInterface.addColumn("attendence", "leave_detail_id", {
        type: Sequelize.INTEGER,
        allowNull: true,
      });
    },
};
