import * as dotenv from "dotenv";
dotenv.config();

export const MAIL_CONFIG = {
  HOST: process.env.MAIL_HOST || "smtp.ethereal.email",
  PORT: Number(process.env.MAIL_PORT) || 587,
  USER: process.env.MAIL_USER || "",
  PASS: process.env.MAIL_PASS || "",
};
