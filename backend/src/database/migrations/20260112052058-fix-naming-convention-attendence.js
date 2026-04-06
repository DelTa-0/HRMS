'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   await queryInterface.renameColumn("attendence", "createdAt","created_at" )
      await queryInterface.renameColumn("attendence", "updatedAt","updated_at" )
    await queryInterface.renameColumn("attendence", "userId","user_id" )


  },

  async down (queryInterface, Sequelize) {
    await queryInterface.renameColumn("attendence","created_at", "createdAt" )
      await queryInterface.renameColumn("attendence","updated_at", "updatedAt" )
    await queryInterface.renameColumn("attendence","user_id", "userId" )
  }
};
