
const express = require('express');
const router = express.Router();
const chatbotController = require('../controllers/chatbotController');

// Test endpoint
router.get('/test', (req, res) => {
  res.status(200).json({ message: 'Chatbot routes working!' });
});

// Route to handle chatbot queries
router.post('/query', chatbotController.handleChatbotQuery);

module.exports = router;
