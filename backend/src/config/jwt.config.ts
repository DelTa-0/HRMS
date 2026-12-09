import * as dotenv from "dotenv";
dotenv.config();

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is not set. Run `npm run setup` or add it to backend/.env");
}

export const JWT_CONFIG = {
  SECRET: process.env.JWT_SECRET,
};
