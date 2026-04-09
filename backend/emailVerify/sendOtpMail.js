import nodemailer from "nodemailer";
import dotenv from "dotenv";

export const sendOtpMail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.PASSWORD,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL,
    to: email,
    subject: "OTP for Password Reset",
    html: `<p>Your OTP for password reset is: <strong>${otp}</strong></p>`,
  };

  transporter.sendMail(mailConfiquration, function (error, info) {
    if (error) throw Error(error);
    console.log("Otp Send Successfully");
    console.log(info);
  });
};
