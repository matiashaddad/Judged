
const axios = require('axios');

// Helper function for translating text using Google Translate API
const translateText = async (text, targetLanguage) => {
    try {
        const response = await axios.post('https://translation.googleapis.com/language/translate/v2', {
            q: text,
            target: targetLanguage,
            key: process.env.GOOGLE_API_KEY,
        });
        return response.data.data.translations[0].translatedText;
    } catch (error) {
        console.error('Error in translation:', error);
        throw new Error('Failed to translate text');
    }
};

module.exports = {
    translateText,
};

