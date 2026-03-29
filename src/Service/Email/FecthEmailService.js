const { convert } = require('html-to-text');
const { IMAP_SEARCH_CONFIG } = require('../../../config');
const { simpleParser } = require('mailparser');
const {getPromptData, replaceDynamicValues} = require('../Prompt/PromptManager');
const callOpenAi = require('../LLM/LLMservice');
const createCaseID = require('../DBService/CaseService');
const sendEmailResponse = require('./SendEmailService');
const { getIMAPClient } = require('../../Infra/IMAP/imapService');

const readMail = async () => {
    try {
        const connection = await getIMAPClient()
        const box = await connection.openBox('INBOX');
        const searchCriteria = ['UNSEEN',['FROM', IMAP_SEARCH_CONFIG]];
        const fetchOptions = {
          bodies: ['HEADER', 'TEXT',''],
          markSeen: false,
        };
        const results = await connection.search(searchCriteria, fetchOptions);
        let emailPrompt = await getPromptData()
        results.map(async (item) => {
            const all = item.parts.find(part => part.which === '');
            const raw = all.body;
    
            const parsed = await simpleParser(raw);
            
            let emailText = convert(parsed.html);
            let match = parsed?.from?.text?.match(/<(.+?)>/);
            let emailId = match ? match[1] : null;
            match = parsed?.messageId?.match(/<(.+?)>/);
            let messageId = match ? match[1] : null;
            let emailMetaData = {
                from: emailId,
                subject: parsed?.subject,
                body: emailText,
                messageId: messageId,
                date: parsed?.date
            }
            console.log(JSON.stringify(emailMetaData));
            emailPrompt = replaceDynamicValues(emailPrompt?.data,emailText,'CUSTOMERMESSAGE')
            let response = await callOpenAi(emailPrompt)

            if (response && response?.success && response?.data) {
                console.log(response?.data)
                let caseCreateResponse = await createCaseID(response?.data)
                if (caseCreateResponse.success && caseCreateResponse.data) {
                    await sendEmailResponse(emailId, response?.data?.suggested_response)
                }
            }
        });
        // connection.end();
    } catch (error) {
        console.log(error);
    }
};

module.exports = {
  readMail,
};