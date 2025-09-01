
const userService = require('../services/userService');

exports.registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body; // User registration data

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Username, email, and password are required' });
    }

    // Call user service to handle the registration
    const newUser = await userService.register(username, email, password);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: newUser,
    });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while registering the user.',
    });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body; // User login data

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Call user service to handle the login
    const token = await userService.login(email, password);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,           // JWT token
    });
  } catch (error) {
    console.error('Error logging in user:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while logging in the user.',
    });
  }
};
