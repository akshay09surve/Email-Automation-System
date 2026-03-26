const { readMail } = require("./Email/FecthEmailService");

async function fetchEmailTimer() {
    try {
        console.log('Email timer started')
        await readMail()
    } catch (err) {
        console.error(err);
    }

    setTimeout(fetchEmailTimer, 300000);
}

module.exports = fetchEmailTimer