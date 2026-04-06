"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn("leave_details", "leave_balance", {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue:15
      });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn("leave_details", "leave_balance",{
        type: Sequelize.INTEGER,
        allowNull: false,
      
    });
  },
};
