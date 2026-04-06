'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`
      ALTER TYPE "enum_Users_role" ADD VALUE IF NOT EXISTS 'hr';
    `);
  },

  async down(queryInterface, Sequelize) {
    // PostgreSQL does NOT support removing enum values easily
    // Usually left empty
  }
};
