import { mailHelper, mailHelperChangePassword } from "../helpers/mail.helper";
import eventBus from "../utils/eventBus";
import createTransporter, { isMailConfigured } from "./mail.transport";
import { APP_CONFIG } from "../config/app.config";
import Logger from "../lib/logger";

// Listener errors must be caught: an async EventEmitter listener that rejects is an
// unhandled rejection, which crashes the Node process.

eventBus.on(
  "userCreated",
  async (userData: { email: string; password: string; token: string }) => {
    const verificationLink = `${APP_CONFIG.BACKEND_URL}/api/v1/login/verify-email?token=${userData.token}`;
    if (!isMailConfigured()) {
      Logger.warn(
        `[mail not configured] Verification email for ${userData.email} not sent. Verify here: ${verificationLink}`,
      );
      return;
    }
    try {
      await createTransporter().sendMail(mailHelper(userData, verificationLink));
    } catch (err) {
      Logger.error(`Failed to send verification email to ${userData.email}: ${err}`);
      Logger.warn(`Verification link for ${userData.email}: ${verificationLink}`);
    }
  },
);

eventBus.on(
  "changePassword",
  async (userData: { email: string; token: string }) => {
    if (!isMailConfigured()) {
      Logger.warn(
        `[mail not configured] Password-reset OTP for ${userData.email}: ${userData.token}`,
      );
      return;
    }
    try {
      await createTransporter().sendMail(mailHelperChangePassword(userData));
    } catch (err) {
      Logger.error(`Failed to send password-reset email to ${userData.email}: ${err}`);
    }
  },
);
