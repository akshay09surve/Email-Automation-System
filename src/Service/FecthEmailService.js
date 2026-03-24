const imaps = require('imap-simple');
const { convert } = require('html-to-text');
const { READ_MAIL_CONFIG } = require('../../config');
const { simpleParser } = require('mailparser');

const readMail = async () => {
    try {
        const connection = await imaps.connect(READ_MAIL_CONFIG);
        console.log('CONNECTION SUCCESSFUL', new Date().toString());
        const box = await connection.openBox('INBOX');
        const searchCriteria = ['UNSEEN',['FROM', 'belinda.soansYXFtdGVjaG5vbG9naWVzLmNvbQ==@naukri.com']];
        const fetchOptions = {
          bodies: ['HEADER', 'TEXT',''],
          markSeen: false,
        };
        const results = await connection.search(searchCriteria, fetchOptions);
        results.map(async (item) => {
            const all = item.parts.find(part => part.which === '');
            const raw = all.body;
    
            const parsed = await simpleParser(raw);
            
            let emailText = convert(parsed.html);
            let emailMetaData = {
                from: parsed?.from?.text,
                subject: parsed?.subject,
                body: emailText,
                date: parsed?.date
            }
            console.log(JSON.stringify(emailMetaData));
            
        });
        connection.end();
    } catch (error) {
        console.log(error);
    }
};

module.exports = {
  readMail,
};