"use strict";

const { ENUM } = require('sequelize');


/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert("event_type", [
      {
        name: "Holiday",
        color: "#880808",
        can_change:false
      },
    ]);
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete("event_type", null, {});
  },
};
