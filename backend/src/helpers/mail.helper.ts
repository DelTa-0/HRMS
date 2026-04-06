export type IRecipent = {
  email: string;
  password: string;
};
export type IChangePassword = {
  email: string;
  token: string;
};
export const mailHelper = (recipient: IRecipent, verificationLink: string) => {
  const mailOptions = {
    from: "no-reply@example.com",
    to: recipient.email,
    subject: "Verify your account",
    html: `
      <p> Your password is ${recipient.password} </p>
      <p>Click the button below to verify your email!</p>
      
      <a href="${verificationLink}">
        <button style="padding:10px 20px;background:#4CAF50;color:white;border:none;border-radius:5px;cursor:pointer;">
          Confirm Email
        </button>
      </a>
    `,
  };
  return mailOptions;
};

export const mailHelperChangePassword = (recipient: IChangePassword) => {
  const mailOptions = {
    from: "no-reply@example.com",
    to: recipient.email,
    subject: "One time password",
    html: `
      <p> Your otp to change password is <b>${recipient.token} </b></p>
    `,
  };
  return mailOptions;
};
