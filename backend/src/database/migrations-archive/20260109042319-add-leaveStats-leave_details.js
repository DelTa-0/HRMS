"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(async (t) => {
      await queryInterface.changeColumn('leave_details', 'leave_status', {
        type: Sequelize.STRING
      }, { transaction: t });
      await queryInterface.sequelize.query(
        'DROP TYPE IF EXISTS "enum_leave_details_leave_status";', 
        { transaction: t }
      );

      await queryInterface.changeColumn('leave_details', 'leave_status', {
        type: Sequelize.ENUM('APPROVED', 'REJECTED', 'PENDING', 'CANCELLED'),
      }, { transaction: t });
    });
},
  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn("leave_details", "leave_status",{
        type: Sequelize.ENUM("APPROVED", "REJECTED"),
        allowNull: false,
        defaultValue: "PENDING",
       
    });

  },
};
