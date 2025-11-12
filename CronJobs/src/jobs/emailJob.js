const cron = require("node-cron");
const { sendWelcomeEmail } = require("../services/emailService");

// Har din subha 9 baje email bhejna
cron.schedule("0 9 * * *", async () => {
  console.log("📅 CRON Job started: Sending daily emails...");
  
  const users = ["fahad@example.com", "ashar@example.com"]; // Example users list
  for (const email of users) {
    await sendWelcomeEmail(email);
  }

  console.log("✅ CRON Job completed at", new Date().toLocaleString());
});
