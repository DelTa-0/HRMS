"use strict";

/**
 * Legacy seeder: it used to insert a demo row with a plain-text password into the
 * unused "hr" table. Kept as a no-op so databases that already ran it stay consistent.
 *
 * @type {import('sequelize-cli').Migration}
 */
module.exports = {
  async up() {},
  async down() {},
};
