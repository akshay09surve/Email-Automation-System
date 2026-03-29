const { SEND_MAIL_CONFIG } = require("../../../config");
const { getNodeMailerClient } = require("../../Infra/NodeMailer/nodeMailer")

const sendEmailResponse = async (emailId, emailBody) => {
    try {
        const transporter = await getNodeMailerClient()
        const info = await transporter.sendMail({
            from: SEND_MAIL_CONFIG?.auth?.user, // sender address
            to: emailId, // list of recipients
            subject: "", // subject line
            text: emailBody, // plain text body
        });
    } catch (error) {
        
    }
}

module.exports = sendEmailResponse