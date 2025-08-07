"use server";
import nodemailer from "nodemailer";
import { ResetPasswordEmailTemplate } from "@components/templates/reset-password-template";

const baseUrl = 'http://localhost:3000';

const transporter = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 587,
  auth: {
    user: process.env.MAILTRAP_USER,
    pass: process.env.MAILTRAP_PASS,
  },
  logger: true,
  debug: true,
});

export async function sendResetPasswordEmail(email: string, token: string) {
  const resetUrl = `${baseUrl}/reset-password?token=${token}`;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Reset Your Password",
    html: ResetPasswordEmailTemplate({ email, resetUrl }),
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Error sending reset password email:", error);
    throw error;
  }
}
