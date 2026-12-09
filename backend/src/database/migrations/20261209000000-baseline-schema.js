"use strict";
const fs = require("fs");
const path = require("path");

/**
 * Baseline: creates the full HRMS schema on an EMPTY database.
 *
 * The original migration history (src/database/migrations-archive) could not be
 * replayed from scratch, so it was squashed into baseline/schema.sql, a dump of a
 * fully migrated database. Databases that already have the schema (any DB that ran
 * the old migrations) are detected and left untouched.
 *
 * @type {import('sequelize-cli').Migration}
 */
module.exports = {
  async up(queryInterface) {
    const [rows] = await queryInterface.sequelize.query(
      "SELECT to_regclass('public.users') IS NOT NULL AS has_schema",
    );
    if (rows[0].has_schema) {
      console.log("baseline-schema: existing schema detected, skipping");
      return;
    }
    const sql = fs.readFileSync(
      path.join(__dirname, "..", "baseline", "schema.sql"),
      "utf8",
    );
    await queryInterface.sequelize.query(sql);
  },

  async down() {
    throw new Error("The baseline migration cannot be undone; drop the database instead.");
  },
};
