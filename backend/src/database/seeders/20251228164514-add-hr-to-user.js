"use strict";
const bcrypt = require("bcrypt");

/**
 * Creates the first HR admin so a fresh install can log in.
 * Credentials come from backend/.env (SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD);
 * `npm run setup` generates them. Skipped if that email already exists.
 *
 * @type {import('sequelize-cli').Migration}
 */
module.exports = {
  async up(queryInterface) {
    const email = process.env.SEED_ADMIN_EMAIL;
    const password = process.env.SEED_ADMIN_PASSWORD;
    if (!email || !password) {
      throw new Error("Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in backend/.env");
    }

    const [existing] = await queryInterface.sequelize.query(
      "SELECT id FROM users WHERE lower(company_email) = lower(:email)",
      { replacements: { email } },
    );
    if (existing.length) {
      console.log(`Admin ${email} already exists, skipping`);
      return;
    }

    const now = new Date();
    await queryInterface.bulkInsert("users", [
      {
        first_name: "HR",
        last_name: "Admin",
        company_email: email,
        personal_email: email,
        password: await bcrypt.hash(password, 10),
        role: "hr",
        verified: true,
        status: "active",
        work_type: "ONSITE",
        permanent_address: "Head office",
        country_code: 977,
        personal_phone_number: "9800000000",
        citizenship_number: "ADMIN-0001",
        enroll_date: now,
        date_of_birth: "1990-01-01",
        created_at: now,
        updated_at: now,
      },
    ]);
    await queryInterface.sequelize.query(
      "UPDATE users SET employee_id = 'KTK_' || extract(year from now())::int || '-' || id WHERE lower(company_email) = lower(:email) AND employee_id IS NULL",
      { replacements: { email } },
    );
  },

  async down(queryInterface) {
    const email = process.env.SEED_ADMIN_EMAIL;
    if (email) await queryInterface.bulkDelete("users", { company_email: email }, {});
  },
};
