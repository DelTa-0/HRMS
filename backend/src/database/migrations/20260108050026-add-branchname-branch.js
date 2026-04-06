'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("bank_accounts", "branch_name", {
      type: Sequelize.STRING,
      allowNull:true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("bank_accounts", "branch_name");
  },
};
