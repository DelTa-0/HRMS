"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("holiday", "event_type_id", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references:{
        model:'event_type',
        key:'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    });
    
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("holiday", "event_type_id");
  },
};
