
const bcrypt = require('bcryptjs');  // Use bcryptjs if installed instead of bcrypt
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const register = async (username, email, password) => {
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    return newUser;
  } catch (error) {
    throw new Error('Error registering user: ' + error.message);
  }
};

const login = async (email, password) => {
  try {
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error('User not found');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    return token;
  } catch (error) {
    throw new Error('Error logging in user: ' + error.message);
  }
};

module.exports = { register, login };
