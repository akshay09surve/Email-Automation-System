const { randomUUID } = require("node:crypto");
const { getDBclient } = require("../../Infra/MongoDB/MongoDBConnection")

const createCaseID = async (caseMetaData) => {
    try {
        let DBstore = await getDBclient()
        const database = DBstore.db('sample_mflix');
        const promptDB = database.collection('Case_Records');
        // let prompt = await promptDB.findOne({ promptId: 'PMD-01' });
        console.log(caseMetaData)
        caseMetaData.caseId = randomUUID().slice(0,5)+'_'+(new Date().toISOString().replace(/[-,:,.,T,Z]/g,''))
        let response = await promptDB.insertOne(caseMetaData);
        
        return {success:true, data:caseMetaData.caseId}
        
    } catch (error) {
        return {success: false, data:false}
    }
}

module.exports = createCaseID