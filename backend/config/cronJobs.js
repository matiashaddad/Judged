

const cron = require('node-cron');
const crimeDataService = require('../services/crimeDataService');

// Schedule a job to update crime data every day at midnight
cron.schedule('0 0 * * *', async () => {
  try {
    console.log('Starting crime data update...');
    await crimeDataService.updateCrimeData();
    console.log('Crime data update completed successfully');
  } catch (error) {
    console.error('Error updating crime data:', error);
  }
});

module.exports = {};
