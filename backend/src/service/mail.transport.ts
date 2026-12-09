import { MAIL_CONFIG } from "../config/mail.config";
import nodemailer from "nodemailer";

export const isMailConfigured = () => Boolean(MAIL_CONFIG.USER && MAIL_CONFIG.PASS);

const createTransporter = () => {
  const transport = nodemailer.createTransport({
    host: MAIL_CONFIG.HOST,
    port: MAIL_CONFIG.PORT,
    auth: {
      user: MAIL_CONFIG.USER,
      pass: MAIL_CONFIG.PASS,
    },
  });
  return transport;
};
export default createTransporter;
