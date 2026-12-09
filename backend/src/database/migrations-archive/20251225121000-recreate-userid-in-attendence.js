"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. Remove the old userId column

    // 2. Add a new userId column with INTEGER type and FK
    await queryInterface.addColumn("attendence", "userId", {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: { model: "users", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    });
  },

  async down(queryInterface, Sequelize) {
    // Revert: remove INTEGER userId and add STRING userId
    await queryInterface.removeColumn("attendence", "userId");
    await queryInterface.addColumn("attendence", "userId", {
      type: Sequelize.STRING,
      allowNull: true,
    });
  },
};
