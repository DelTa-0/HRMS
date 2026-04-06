"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.removeColumn("users","email");
    await queryInterface.removeColumn("users","filePath");
    await queryInterface.removeColumn("users","orignalName");

  },

  async down(queryInterface, Sequelize) {
    await queryInterface.addColumn("users","email",{
      type: Sequelize.STRING,
      allowNull: false,
    });
    await queryInterface.addColumn("users","filePath",{
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn("users","orignalName",{
      type: Sequelize.STRING,
      allowNull: true,
    });
  },
};
