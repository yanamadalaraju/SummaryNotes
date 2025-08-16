const nodemailer = require("nodemailer");

const senderEmail = "hemanthuppala@iiiqai.com";
const senderPassword = "Hemanth@432"; // Make sure this is correct

const transporter = nodemailer.createTransport({
  host: "smtp.titan.email",
  port: 465,
  secure: true, // Use SSL
  auth: {
    user: senderEmail,
    pass: senderPassword,
  },
});

const mailOptions = {
  from: `"Hemanth Uppala" <${senderEmail}>`,
  to: "rajeshyanamadala2000@gmail.com", // Change this if needed
  subject: "✅ Test Email via Titan SMTP (SSL)",
  text: "Hi! This is a test email sent using Titan SMTP server with SSL and Nodemailer.",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) return console.error("❌ Error:", error);
  console.log("✅ Email sent successfully:", info.response);
});
