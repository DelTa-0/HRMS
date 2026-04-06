'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn("users", "phone_no", "personal_phone_number");
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.renameColumn("users", "personal_phone_number","phone_no");
  },
};
