import { mailHelper, mailHelperChangePassword } from "../helpers/mail.helper";
import eventBus from "../utils/eventBus";
import createTransporter from "./mail.transport";

eventBus.on(
  "userCreated",
  async (userData: { email: string;password:string; token: string }) => {
    const verificationLink = `http://localhost:3000/api/v1/login/verify-email?token=${userData.token}`;
    const transporter = createTransporter();
    const mail = mailHelper(userData, verificationLink);
    await transporter.sendMail(mail);
  },
);

eventBus.on(
  "changePassword",
  async (userData: { email: string; token: string }) => {
    const transporter = createTransporter();
    const mail = mailHelperChangePassword(userData);
    await transporter.sendMail(mail);
  },
);