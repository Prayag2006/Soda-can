import nodemailer from 'nodemailer';

export const sendEmail = async ({ email, subject, text, html }) => {
  const mailConfig = process.env.EMAIL_SERVICE_CONFIG;

  if (!mailConfig || mailConfig === 'console') {
    console.log('\n======================================================================');
    console.log('📨  MOCK EMAIL DISPATCH (EMAIL_SERVICE_CONFIG=console)');
    console.log(`📅  Date:    ${new Date().toLocaleString()}`);
    console.log(`👤  To:      ${email}`);
    console.log(`📌  Subject: ${subject}`);
    console.log('----------------------------------------------------------------------');
    console.log(`📄  Text Content:\n${text}`);
    console.log('======================================================================\n');
    return { mock: true, messageId: `mock-id-${Date.now()}` };
  }

  try {
    let transporter;
    if (mailConfig.startsWith('smtp://') || mailConfig.startsWith('smtps://')) {
      transporter = nodemailer.createTransport(mailConfig);
    } else {
      transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
        port: Number(process.env.EMAIL_PORT) || 587,
        secure: process.env.EMAIL_SECURE === 'true',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });
    }

    const senderEmail = process.env.EMAIL_USER || 'no-reply@drinkgoldilocks.com';
    const mailOptions = {
      from: `"Goldilocks Cocktails" <${senderEmail}>`,
      to: email,
      subject: subject,
      text: text,
      html: html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✉️ Email successfully dispatched to ${email}: ${info.messageId}`);
    return info;
  } catch (error) {
    console.error('❌ Failed to dispatch email via Nodemailer:', error.message);
    throw new Error('Email transmission failed');
  }
};

export default sendEmail;
