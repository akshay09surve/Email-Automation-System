const { readMail } = require("./Email/FecthEmailService");

async function fetchEmailTimer() {
    try {
        let now = new Date()
        console.log(`Email timer started at ${now}`)
        await readMail()
    } catch (err) {
        console.error(err);
    }

    setTimeout(fetchEmailTimer, 300000);
}

module.exports = fetchEmailTimer