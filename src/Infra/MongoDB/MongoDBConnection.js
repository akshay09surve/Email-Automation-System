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
        if (dbName) {
            client = client.db(dbName)
        } else {
            client = client.db()
        }
        return true
    } catch (err) {
        console.error("MongoDB connection error:", err);
        return false
    }
}

function getDBclient() {
    if (!client) {
        console.error("DB not initialized. Call connectMongoDB first.");
        return false
    }
    return client;
}

module.exports = {connectMongoDB,getDBclient}