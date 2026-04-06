'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
  
     await queryInterface.bulkInsert('Users', [{
       firstName: 'hr',
       lastName: 'admin',
       email: 'hr@example.com',
       password: 'admin',
       createdAt: new Date(),
       updatedAt: new Date(),
     }], {});
    
  },

  async down (queryInterface, Sequelize) {
    

     await queryInterface.bulkDelete('Users', null, {});
     
  }
};
