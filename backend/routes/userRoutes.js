
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Test endpoint
router.get('/test', (req, res) => {
  res.status(200).json({ message: 'User routes working!' });
});

// Define route for user registration
router.post('/register', userController.registerUser);

// Define route for user login
router.post('/login', userController.loginUser);

module.exports = router;
