const nodemailer = require("nodemailer");
const config = require("../config/config");

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

const sendEmail = async (to, subject, html, text) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `${process.env.EMAIL_FROM_NAME || "Freelance Platform"} <${
        process.env.EMAIL_FROM_ADDRESS || process.env.EMAIL_USER
      }>`,
      to,
      subject,
      html,
      text,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", result.messageId);
    return result;
  } catch (error) {
    console.error("Email send error:", error);
    throw error;
  }
};

const sendWelcomeEmail = async (user) => {
  const subject = "Freelance Platform'a Hoş Geldiniz!";
  const html = `
    <h1>Merhaba ${user.name}!</h1>
    <p>Freelance Platform'a hoş geldiniz. Hesabınız başarıyla oluşturuldu.</p>
    <p>Artık projeler keşfedebilir ve teklifler verebilirsiniz.</p>
  `;
  const text = `Merhaba ${user.name}! Freelance Platform'a hoş geldiniz.`;

  return sendEmail(user.email, subject, html, text);
};

const sendPasswordResetEmail = async (user, resetToken) => {
  const subject = "Şifre Sıfırlama Talebi";
  const resetUrl = `${
    process.env.FRONTEND_URL || "http://localhost:3000"
  }/reset-password?token=${resetToken}`;

  const html = `
    <h1>Şifre Sıfırlama</h1>
    <p>Merhaba ${user.name},</p>
    <p>Şifre sıfırlama talebiniz alındı. Aşağıdaki linke tıklayarak yeni şifrenizi belirleyebilirsiniz:</p>
    <a href="${resetUrl}">Şifremi Sıfırla</a>
    <p>Bu link 1 saat geçerlidir.</p>
  `;
  const text = `Şifre sıfırlama linki: ${resetUrl}`;

  return sendEmail(user.email, subject, html, text);
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendPasswordResetEmail,
};
