// /utils/checkDatabase.js

const mongoose = require('mongoose');
const CrimeQuery = require('../models/CrimeQuery');
const config = require('../config/config');

// Connect to the database
mongoose.connect(config.dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('Connected to database');
    
    // Fetch all crime queries from the CrimeQuery collection
    const crimeQueries = await CrimeQuery.find();

    // Log the results to the console
    console.log('All Crime Queries:');
    console.log(crimeQueries);

    // Close the connection
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('Error connecting to the database:', err);
  });
