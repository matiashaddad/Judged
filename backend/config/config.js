
require('dotenv').config();

module.exports = {
    dbURI: process.env.DB_URI || 'mongodb://localhost:27017/legal_process_db',
    googleApiKey: process.env.GOOGLE_API_KEY,
    crimeAPIKey: process.env.CRIME_API_KEY,
    port: process.env.PORT || 3000,
    JWT_SECRET: process.env.JWT_SECRET,
};
