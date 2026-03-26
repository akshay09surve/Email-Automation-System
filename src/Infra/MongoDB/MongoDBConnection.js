const { MongoClient } = require('mongodb');
require('dotenv').config()

const uri = process.env.MONGODB_URL;

let client;

async function connectMongoDB(dbName='') {
    if (client) {
        return client
    }

    try {
        client = new MongoClient(uri)
        console.log('MongoDB connected successfully.')
        // if (dbName) {
        //     client = client.db(dbName)
        // } else {
        //     client = client.db()
        // }
        return true
    } catch (err) {
        console.error("MongoDB connection error:", err);
        return false
    }
}

async function getDBclient() {
    if (!client) {
        client = await connectMongoDB()
        return client
    }
    return client;
}

module.exports = {connectMongoDB,getDBclient}