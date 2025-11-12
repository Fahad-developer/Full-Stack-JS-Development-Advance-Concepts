const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendWelcomeEmail(toEmail) {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: toEmail,
      subject: "Welcome to our app!",
      text: "Hi Fahad! 👋 Thanks for signing up!",
    });
    console.log("✅ Email sent to:", toEmail);
  } catch (error) {
    console.error("❌ Email error:", error.message);
  }
}

module.exports = { sendWelcomeEmail };
