'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addConstraint("attendence", {
      fields: ["user_id", "attendence_date"],
      type: "unique",
      name: "unique_user_attendence_date",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint(
      "attendence",
      "unique_user_attendence_date"
    );
  },
};

