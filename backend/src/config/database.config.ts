import * as dotenv from "dotenv";
dotenv.config();

export const DATABASE_CONFIG = {
  HOST: process.env.DB_HOST || "localhost",
  PORT: Number(process.env.DB_PORT) || 5432,
  USERNAME: process.env.DB_USER || "postgres",
  PASSWORD: process.env.DB_PASSWORD || "admin",
  DATABASE: process.env.DB_NAME || "hrms_db",
};
