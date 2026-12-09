"use strict";
/** @type {import('sequelize-cli').Migration} */
const { DataTypes } = require("@sequelize/core");
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("attendence", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },

      presence: {
        type: Sequelize.ENUM("present", "absent", "holiday"),
        allowNull: false,
      },
      presence_type: {
        type: Sequelize.ENUM("online", "office", "leave"),
        allowNull: true,
      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("attendence");
  },
};
