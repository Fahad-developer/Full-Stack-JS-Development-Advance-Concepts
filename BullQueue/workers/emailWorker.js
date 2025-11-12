const emailQueue = require('../queues/emailQueue');
const nodemailer = require('nodemailer');

// Configure Nodemailer transporter (for demo using Gmail)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-email-password'
  }
});

// Process email jobs, Send Emails using Node Mailer.
emailQueue.process(async (job) => {
  console.log(`Sending welcome email to ${job.data.email}`);

  const mailOptions = {
    from: 'your-email@gmail.com',
    to: job.data.email,
    subject: 'Welcome to Our App!',
    text: `Hello ${job.data.name}, Welcome to our platform!`
  };

  await transporter.sendMail(mailOptions);
  console.log(`Email sent to ${job.data.email}`);
});
