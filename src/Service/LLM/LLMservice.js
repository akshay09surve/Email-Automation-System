const client = require("../../Infra/LLM/LLMIntegration");

const callOpenAi = async (promptToLLM) => {
    try {        
        if (!promptToLLM) {
            return {success: false, data:false}
        }
    
        const response = await client.responses.create({
            model: "openai/gpt-oss-20b",
            input: `${promptToLLM}`,
        });
        
        return {success: true, data:JSON.parse(response.output_text)}
    } catch (error) {
        return {success: false, data: false}
    }
}

module.exports = callOpenAi