const nodemailer = require("nodemailer");
const { SEND_MAIL_CONFIG } = require("../../../config");
require('dotenv').config()

let nodeMailerClient;

async function connectNodeMailer() {
    if (nodeMailerClient) {
        return nodeMailerClient
    }

    try {
        // Create a transporter using SMTP
        nodeMailerClient = nodemailer.createTransport(SEND_MAIL_CONFIG);
        
        console.log('NodeMailer connection successfull')
        return true
    } catch (err) {
        console.error("nodeMailer connection error:", err);
        return false
    }
}

async function getNodeMailerClient() {
    if (!nodeMailerClient) {
        nodeMailerClient = await connectNodeMailer()
        return nodeMailerClient
    }
    return nodeMailerClient;
}

module.exports = {connectNodeMailer,getNodeMailerClient}