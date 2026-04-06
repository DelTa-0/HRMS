"use strict";

const { ENUM } = require('sequelize');


/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert("users", [
      {
        firstName: "hr",
        lastName: "admin",
        email: "Hr123@gmail.com",
        password: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
        role:"hr",
        verified:true
      },
    ]);
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete("hr", null, {});
  },
};
