require('dotenv').config()

const READ_MAIL_CONFIG = {
  imap: {
    user: process.env.EMAIL,
    password: process.env.READ_EMAIL_PASSWORD,
    host: 'imap.gmail.com',
    port: 993,
    authTimeout: 10000,
    tls: true,
    tlsOptions: { rejectUnauthorized: false },
  },
};

const SEND_MAIL_CONFIG = {
  service: 'gmail',
  auth: {
    user: process.env.EMAIL,
    pass: process.env.SEND_EMAIL_PASSWORD,
  },
};

module.exports = {READ_MAIL_CONFIG, SEND_MAIL_CONFIG}