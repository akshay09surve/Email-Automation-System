const { getDBclient } = require("../../Infra/MongoDB/MongoDBConnection");

const getPromptData = async() => {
    try {
        let DBstore = await getDBclient()
        const database = DBstore.db('sample_mflix');
        const promptDB = database.collection('Prompt');
        let prompt = await promptDB.findOne({ promptId: 'PMD-01' });
        
        return {success:true, data:prompt?.prompt}
        
    } catch (error) {
        return {success: false, data:false}
    }
}

const replaceDynamicValues = (prompt, message, flag) => {
    try {
        switch (flag) {
            case 'CUSTOMERMESSAGE':
                prompt = prompt.replaceAll('$USER_EMAIL_CONTENT$', message)
                return prompt;
            //Multiple fields can be added
            default:
                break;
        }
    } catch (error) {
        
    }
}

module.exports = {getPromptData, replaceDynamicValues}