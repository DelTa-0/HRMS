"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
      ALTER TYPE enum_attendence_presence_type
      ADD VALUE IF NOT EXISTS 'office';
    `);
  },

  async down() {
    // PostgreSQL does NOT support removing ENUM values safely
  },
};
