const Express = require('express')
const bodyparser = require('body-parser')
const { connectMongoDB } = require('./src/Infra/MongoDB/MongoDBConnection')
const fetchEmailTimer = require('./src/Service/FetchEmailTimer')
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
    let connectionStatus = await connectMongoDB()
    if (connectionStatus) {        
        fetchEmailTimer()
        app.listen(3000, () => {
            console.log('Server is running on 3000')
        })
    }
}

if (require.main == module) {
    StartServer()
}