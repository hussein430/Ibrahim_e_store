const nodemailer = require("nodemailer");
require("dotenv").config();

const sendEmail = async (options) => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  const mailOptions = {
    from: `E-Shoping <${process.env.EMAIL}>`,
    to: options.email,
    subject: options.subject,
    text: options.massage,
  };

  await transporter.sendMail(mailOptions);
};
module.exports = sendEmail;
