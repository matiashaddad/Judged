
const mongoose = require('mongoose');

// Function to connect to database
const connectToDatabase = async () => {
    try {
        await mongoose.connect(process.env.DB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('Successfully connected to database');
    } catch (error) {
        console.error('Error connecting to the database:', error);
        throw new Error('Failed to connect to the database');
    }
};

// Function to disconnect from database
const closeDatabaseConnection = async () => {
    try {
        await mongoose.disconnect();
        console.log('Successfully disconnected from database');
    } catch (error) {
        console.error('Error disconnecting from the database:', error);
    }
};

module.exports = {
    connectToDatabase, 
    closeDatabaseConnection,
};
