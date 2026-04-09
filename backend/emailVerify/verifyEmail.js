import nodeemailer from "nodemailer";
import "dotenv/config";
import { text } from "express";

export const verifyEmail = (token, email) => {
  const transporter = nodeemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });
  const mailConnfiguration = {
    from: process.env.MAIL_USER,
    to: email,
    subject: "Email Verification",
    text: `Please verify your email by clicking the following link: http://localhost:5173/verify-email?token=${token}`,
  };
  transporter.sendMail(mailConnfiguration, function (error, info) {
    if (error) {
      console.error("Error sending email:", error);
    } else {
      console.log("Email sent successfully:", info.response);
    }
  });
};
