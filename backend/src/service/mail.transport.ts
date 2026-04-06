import { MAIL_CONFIG } from "../config/mail.config";
import nodemailer from "nodemailer";
const createTransporter = () => {
  const transport = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });
  return transport;
};
export default createTransporter;
