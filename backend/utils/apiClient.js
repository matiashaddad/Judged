
const axios = require('axios');

// Function to fetch crime data from an external API
const fetchCrimeDataFromAPI = async (location, dateRange) => {
    try {
        const response = await axios.get(`https://external-crime-api.com/data`, {
            params: {
                location,
                dateRange,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching crime data from external API:', error);
        throw new Error('Failed to fetch crime data from external API');
    }
};

module.exports = {
    fetchCrimeDataFromAPI,
};
