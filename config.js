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
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.SEND_EMAIL_PASSWORD,
  },
};

const IMAP_SEARCH_CONFIG = 'akshaysurve.sk@gmail.com'
const MONGODB_URL = process.env.MONGODB_URL

module.exports = {READ_MAIL_CONFIG, SEND_MAIL_CONFIG, IMAP_SEARCH_CONFIG, MONGODB_URL}