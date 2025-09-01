
const chatbotService = require('../services/chatbotService');

exports.handleChatbotQuery = async (req, res) => {
    try {
        const { userInput } = req.body;   // User Query input
        if (!userInput) {
            return res.status(400).json({ message: 'Input is required' })
        }

        // Call chatbot service to process the user input
        const chatbotResponse = await chatbotService.getResponse(userInput);

        res.status(200).json({
            success: true,
            response: chatbotResponse,
        });
    } catch (error) {
        console.error('Error handling chatbot query:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while processing the chatbot query.',
        });
    }
};