

// A simple chatbot service that returns a mock response based on the input
const getResponse = (userInput) => {
  try {
    // Simulated logic: could be extended to call AI services or external APIs
    if (userInput.toLowerCase().includes('hello')) {
      return 'Hi there! How can I assist you today?';
    } else if (userInput.toLowerCase().includes('crime')) {
      return 'Can you please specify a location and date range for the crime data?';
    } else {
      return 'Sorry, I didn’t understand that. Can you please rephrase?';
    }
  } catch (error) {
    console.error('Error processing chatbot query:', error);
    throw new Error('Failed to generate response');
  }
};

module.exports = { getResponse };
