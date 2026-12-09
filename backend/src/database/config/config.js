// Used by sequelize-cli (migrations/seeders). Reads the same backend/.env as the app.
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../../../.env") });

const base = {
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "admin",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  dialect: "postgres",
  seederStorage: "sequelize",
};

module.exports = {
  development: { ...base, database: process.env.DB_NAME || "hrms_db" },
  test: { ...base, database: process.env.DB_NAME_TEST || "hrms_test" },
  production: { ...base, database: process.env.DB_NAME || "hrms_production" },
};
