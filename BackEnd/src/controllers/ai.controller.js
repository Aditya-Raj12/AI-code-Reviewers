const aiService = require("../services/ai.service")


module.exports.getReview = async (req, res) => {

    const code = req.body.code;
    const language = req.body.language || 'javascript';

    if (!code) {
        return res.status(400).send("Prompt is required");
    }

    try {
        const response = await aiService(code, language);
        res.send(response);
    } catch (error) {
        console.error("Error in getReview:", error);
        res.status(500).send("Server Error: Unable to generate code review.");
    }
}