"use strict";
/** @type {import('sequelize-cli').Migration} */
const { DataTypes } = require("@sequelize/core");
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("hr", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      firstName: {
        type: Sequelize.STRING,
      },
      lastName: {
        type: Sequelize.STRING,
      },
      password: {
        type: Sequelize.STRING,
      },
      email: {
        type: Sequelize.STRING,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      role: {
        type: Sequelize.ENUM("admin", "user", "hr"),
        allowNull: false,
        defaultValue: "hr",
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("hr");
  },
};

// migrations -
