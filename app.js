const Express = require('express')
const bodyparser = require('body-parser')
const { connectMongoDB } = require('./src/Infra/MongoDB/MongoDBConnection')
const fetchEmailTimer = require('./src/Service/FetchEmailTimer')
const { connectNodeMailer } = require('./src/Infra/NodeMailer/nodeMailer')
const { connectNodeIMAP } = require('./src/Infra/IMAP/imapService')
const app = new Express()

app.use(bodyparser.json())
app.get('/liveness', (req, res) => {
    res.status(200).send({
        code: 200,
        Message: 'Application is live',
        Time: new Date()
    })
})

async function StartServer() {
    try {        
        let connectionStatus = await connectMongoDB()
        let nodeMailerConnection = await connectNodeMailer()
        let nodeIMAPConnection = await connectNodeIMAP()
        if (connectionStatus && nodeMailerConnection && nodeIMAPConnection) {   
            const PORT = 3000
            fetchEmailTimer()
            app.listen(PORT, () => {
                console.log(`Server is running on ${PORT}`)
            })
        }
    } catch (error) {
        console.log(error)
    }
}

if (require.main == module) {
    StartServer()
}