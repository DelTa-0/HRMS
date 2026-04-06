'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn("contact_persons", "name", "contact_name");
    await queryInterface.renameColumn("contact_persons", "phone_number", "contact_phone_number");
    await queryInterface.renameColumn("contact_persons", "relation", "contact_relation");
    await queryInterface.addColumn("contact_persons", "additional_contact_name", {
      type: Sequelize.STRING,
      allowNull:true,
    });
    await queryInterface.addColumn("contact_persons", "additional_contact_phone_number", {
      type: Sequelize.STRING,
      allowNull:true,
    });
    await queryInterface.addColumn("contact_persons", "additional_contact_relation", {
      type: Sequelize.STRING,
      allowNull:true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.renameColumn("contact_persons", "contact_name", "name");
    await queryInterface.renameColumn("contact_persons", "contact_phone_number", "phone_number");
    await queryInterface.renameColumn("contact_persons", "contact_relation", "relation");
    await queryInterface.removeColumn("contact_persons", "additional_contact_name");
    await queryInterface.removeColumn("contact_persons", "additional_contact_phone_number");
    await queryInterface.removeColumn("contact_persons", "additional_contact_relation");
  },
};
