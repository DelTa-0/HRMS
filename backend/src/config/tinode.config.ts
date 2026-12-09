import * as dotenv from "dotenv";
dotenv.config();

const TINODE_URL = process.env.TINODE_URL || "http://localhost:6060";

export const TINODE_CONFIG = {
  TINODE_URL,
  // ws(s)://host:port/v0/channels: Tinode's client API endpoint.
  WS_URL: `${TINODE_URL.replace(/^http/, "ws")}/v0/channels`,
  // Not a secret in Tinode's model (every client embeds it), but required to connect.
  API_KEY: process.env.TINODE_API_KEY || "",
  // Server-side secret used to derive each user's Tinode password.
  PASSWORD_SECRET: process.env.TINODE_PASSWORD_SECRET || "",
  REQUEST_TIMEOUT_MS: 10_000,
};
