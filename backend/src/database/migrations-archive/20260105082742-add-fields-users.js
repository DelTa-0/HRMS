"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
   async up(queryInterface,Sequelize) {
    await queryInterface.addColumn('users', 'first_name', {
      type: Sequelize.STRING,
      allowNull: false
    });

    await queryInterface.addColumn('users', 'last_name', {
      type: Sequelize.STRING,
      allowNull: false
    });

    await queryInterface.addColumn('users', 'permanent_address', {
      type: Sequelize.STRING,
      allowNull: false
    });

    await queryInterface.addColumn('users', 'temporary_address', {
      type: Sequelize.STRING,
      allowNull: true
    });

    await queryInterface.addColumn('users', 'country_code', {
      type: Sequelize.INTEGER,
      allowNull: false
    });

    await queryInterface.addColumn('users', 'phone_no', {
      type: Sequelize.STRING(16),
      allowNull: false,
      unique: true
    });

    await queryInterface.addColumn('users', 'enroll_date', {
      type: Sequelize.DATEONLY,
      allowNull: false
    });

    await queryInterface.addColumn('users', 'personal_email', {
      type: Sequelize.STRING,
      allowNull: false
    });

    await queryInterface.addColumn('users', 'company_email', {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    });

    await queryInterface.addColumn('users', 'date_of_birth', {
      type: Sequelize.DATEONLY,
      allowNull: false
    });

    await queryInterface.addColumn('users', 'citizenship_number', {
      type: Sequelize.STRING(30),
      allowNull: false,
      unique: true
    });

    await queryInterface.addColumn('users', 'national_id', {
      type: Sequelize.STRING(30),
      allowNull: true,
      unique: true
    });

    await queryInterface.addColumn('users', 'work_type', {
      type: Sequelize.ENUM('ONSITE', 'REMOTE', 'HYBRID'),
      allowNull: false
    });

    await queryInterface.addColumn('users', 'citizenship_image', {
      type: Sequelize.STRING,
      allowNull: false
    });

    await queryInterface.addColumn('users', 'national_id_image', {
      type: Sequelize.STRING,
      allowNull: true
    });

    await queryInterface.addColumn('users', 'transcript_image', {
      type: Sequelize.STRING,
      allowNull: true
    });

    await queryInterface.addColumn('users', 'course_completion_year', {
      type: Sequelize.STRING(4),
      allowNull: true
    });

    await queryInterface.addColumn('users', 'university_name', {
      type: Sequelize.STRING,
      allowNull: true
    });

    await queryInterface.addColumn('users', 'college_name', {
      type: Sequelize.STRING,
      allowNull: true
    });

    await queryInterface.addColumn('users', 'course_name', {
      type: Sequelize.STRING,
      allowNull: true
    });

    await queryInterface.addColumn("users", "verification_token", {
      type: Sequelize.STRING,
    });
  
    await queryInterface.addColumn('users', 'created_at', {
      type: Sequelize.DATE,
      allowNull: false
    });
    await queryInterface.addColumn('users', 'updated_at', {
      type: Sequelize.DATE,
      allowNull: false
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('users', 'course_name');
    await queryInterface.removeColumn('users', 'college_name');
    await queryInterface.removeColumn('users', 'university_name');
    await queryInterface.removeColumn('users', 'course_completion_year');
    await queryInterface.removeColumn('users', 'transcript_image');
    await queryInterface.removeColumn('users', 'national_id_image');
    await queryInterface.removeColumn('users', 'citizenship_image');
    await queryInterface.removeColumn('users', 'work_type');
    await queryInterface.removeColumn('users', 'national_id');
    await queryInterface.removeColumn('users', 'citizenship_number');
    await queryInterface.removeColumn('users', 'date_of_birth');
    await queryInterface.removeColumn('users', 'company_email');
    await queryInterface.removeColumn('users', 'personal_email');
    await queryInterface.removeColumn('users', 'enroll_date');
    await queryInterface.removeColumn('users', 'phone_no');
    await queryInterface.removeColumn('users', 'country_code');
    await queryInterface.removeColumn('users', 'temporary_address');
    await queryInterface.removeColumn('users', 'permanent_address');
    await queryInterface.removeColumn('users', 'last_name');
    await queryInterface.removeColumn('users', 'first_name');
    await queryInterface.removeColumn('users', 'employee_id');
    await queryInterface.removeColumn('users', 'created_at');
    await queryInterface.removeColumn('users', 'updated_at');
    await queryInterface.removeColumn('users', 'verification_token');
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_users_work_type";'
    );
  }
};


// migrations -
