"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
      await queryInterface.removeColumn("leave_details", "end_leave_date","end_date");
      await queryInterface.renameColumn("leave_details", "start_leave_date","start_date" )
},
  async down(queryInterface, Sequelize) {
    await queryInterface.renameColumn("leave_details", "end_date","end_leave_date");
    await queryInterface.renameColumn("leave_details", "leave_date","start_leave_date" )
  },
};
