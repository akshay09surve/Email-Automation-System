const { getDBclient } = require("../../Infra/MongoDB/MongoDBConnection");

const getPromptData = async () => {
    try {
        let DBstore = await getDBclient()
        const database = DBstore.db('sample_mflix');
        const promptDB = database.collection('Prompt');
        const prompt = await promptDB.findOne({promptId:'PMD-01'});
        return {success:true, data:prompt?.prompt}
        
    } catch (error) {
        return {success: false, data:false}
    }
}

module.exports = getPromptData