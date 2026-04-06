"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("users", "verified", {
      type: Sequelize.BOOLEAN,
    });
    await queryInterface.addColumn("users", "verificationToken", {
      type: Sequelize.STRING,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("users", "verified");
    await queryInterface.removeColumn("users", "verificationToken");
  },
};
