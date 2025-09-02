// /server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const helmet = require('helmet');
const config = require('./config/config');
const { connectToDatabase } = require('./database');

// Import essential routes only
const userRoutes = require('./routes/userRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes');
const questionRoutes = require('./routes/questionRoutes');
const referenceRoutes = require('./routes/referenceRoutes');

// Initialize Express app
const app = express();

// Security and middleware
app.use(helmet());
const allowed = [process.env.CLIENT_ORIGIN || 'http://localhost:5173'];
app.use(cors({
  origin: (origin, cb) => (!origin || allowed.includes(origin)) ? cb(null, true) : cb(new Error('Not allowed by CORS')),
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
}));
app.use(bodyParser.json());

// Define essential routes only
app.use('/api/user', userRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/reference', referenceRoutes);

// Global error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!' 
  });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

// Connect to MongoDB and start server
connectToDatabase()
  .then(() => {
    console.log('Successfully connected to the database');
    
    // Start the server
    const port = config.port || 5000;
    app.listen(port, () => {
      console.log(`🚀 Server is running on port ${port}`);
      console.log(`📊 MongoDB database connected`);
      console.log(` Available routes:`);
      console.log(`   - /api/user (Authentication)`);
      console.log(`   - /api/chatbot (AI Chat)`);
      console.log(`   - /api/questions (Legal Questions)`);
      console.log(`   - /api/reference (Reference Data)`);
    });
  })
  .catch((err) => {
    console.error('Database connection error:', err);
    process.exit(1);
  });