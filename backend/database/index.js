

const mongoose = require('mongoose');
const config = require('../config/config');

// Function to establish a connection to the database
const connectToDatabase = async () => {
    try {
        await mongoose.connect(config.dbURI);
        console.log('Successfully connected to MongoDB');
    } catch (error) {
        console.error('Database connection error:', error);
        process.exit(1);
    }
};

module.exports = {
    connectToDatabase,
};
  