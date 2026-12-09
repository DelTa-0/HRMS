import * as dotenv from "dotenv";
dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

export const APP_CONFIG = {
  PORT,
  // Public URL of this backend (used in links inside emails)
  BACKEND_URL: process.env.BACKEND_URL || `http://localhost:${PORT}`,
  // Frontend origin allowed by CORS
  CORS_ORIGIN: process.env.CORS_ORIGIN || "http://localhost:5173",
};
