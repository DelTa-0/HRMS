import { EmailError } from "../errors/errors";
import User from "../modules/users/user.model";

const verifyEmailService = async (token: string) => {
  if (!token) {
    throw new EmailError("Invalid verification link");
  }
  const user = await User.findOne({ where: { verificationToken: token } });

  if (!user) {
    throw new EmailError("Invalid");
  }
  user.verified = true;
  user.verificationToken = null;
  await user.save();
};
export default verifyEmailService;
