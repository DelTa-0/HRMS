'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.changeColumn('users', 'course_completion_year', {
      type: Sequelize.STRING(),
      allowNull: true
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.changeColumn('users', 'course_completion_year',{
      type: Sequelize.STRING(),
      allowNull: true
    });
  }
};
