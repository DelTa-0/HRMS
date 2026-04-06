"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("leave_details", "approver_id", {
      type: Sequelize.INTEGER,
      allowNull: false,
      references:{
        model:'users',
        key:'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("leave_details", "approver_id");
  },
};
