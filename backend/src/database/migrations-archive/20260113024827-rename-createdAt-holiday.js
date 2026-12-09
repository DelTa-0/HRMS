'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   await queryInterface.renameColumn("holiday", "createdAt","created_at" )
      await queryInterface.renameColumn("holiday", "updatedAt","updated_at" )


  },

  async down (queryInterface, Sequelize) {
    await queryInterface.renameColumn("holiday","created_at", "createdAt" )
      await queryInterface.renameColumn("holiday","updated_at", "updatedAt" )
  }
};
