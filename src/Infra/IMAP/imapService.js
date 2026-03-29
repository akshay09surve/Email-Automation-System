const { READ_MAIL_CONFIG } = require("../../../config");
require('dotenv').config()
const imaps = require('imap-simple');


let imapClient;

async function connectNodeIMAP() {
    if (imapClient) {
        return imapClient
    }

    try {
        imapClient = await imaps.connect(READ_MAIL_CONFIG);
        
        console.log('Node IMAP connection successfull')
        return true
    } catch (err) {
        console.error("Node IMAP connection error:", err);
        return false
    }
}

async function getIMAPClient() {
    if (!imapClient) {
        imapClient = await connectNodeIMAP()
        return imapClient
    }
    return imapClient;
}

module.exports = {connectNodeIMAP,getIMAPClient}