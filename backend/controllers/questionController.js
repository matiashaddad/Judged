// /controllers/questionController.js

const questionDatabaseService = require('../services/questionDatabaseService');
const Question = require('../models/Question');

// Test database connection
exports.testDatabase = async (req, res) => {
  try {
    // Test basic database operations
    const count = await Question.countDocuments();
    res.status(200).json({
      success: true,
      message: 'Database connection working',
      currentQuestions: count
    });
  } catch (error) {
    console.error('Database test failed:', error);
    res.status(500).json({
      success: false,
      message: 'Database connection failed',
      error: error.message
    });
  }
};

// Get all questions
exports.getAllQuestions = async (req, res) => {
  try {
    const questions = await questionDatabaseService.getAllQuestions();
    res.status(200).json({
      success: true,
      count: questions.length,
      data: questions
    });
  } catch (error) {
    console.error('Error getting questions:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving questions'
    });
  }
};

// Get question by ID/key
exports.getQuestionById = async (req, res) => {
  try {
    const { id } = req.params;
    const question = await questionDatabaseService.getQuestionByKey(id);
    
    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.status(200).json({
      success: true,
      data: question
    });
  } catch (error) {
    console.error('Error getting question:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving question'
    });
  }
};
// controller with step/tags
exports.searchQuestions = async (req, res) => {
  try {
    const { q, tags, steps, step, county } = req.query;

    // New stepped-level filtering when step and/or tags are provided
    if (step || tags) {
      const data = await questionDatabaseService.searchStepped({ step, tags, county });
      return res.status(200).json({
        success: true,
        count: data.length,
        data
      });
    }

    // Existing behaviors
    let results = [];
    if (q) {
      results = await questionDatabaseService.searchQuestionsByText(q);
    } else if (steps) {
      const stepArray = steps.split(',').map(s => s.trim());
      results = await questionDatabaseService.searchQuestionsBySteps(stepArray);
    } else {
      results = await questionDatabaseService.getAllQuestions();
    }

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    console.error('Error searching questions:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching questions'
    });
  }
};
  
// Get available steps
exports.getSteps = async (req, res) => {
  try {
    const steps = await questionDatabaseService.getAllSteps();
    res.status(200).json({
      success: true,
      data: steps
    });
  } catch (error) {
    console.error('Error getting steps:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving steps'
    });
  }
};

// Get available tags
exports.getTags = async (req, res) => {
  try {
    const tags = await questionDatabaseService.getAllTags();
    res.status(200).json({
      success: true,
      data: tags
    });
  } catch (error) {
    console.error('Error getting tags:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving tags'
    });
  }
};

// Load data to database (one-time setup)
exports.loadDataToDatabase = async (req, res) => {
  try {
    console.log(' Starting data load process...');
    
    const result = await questionDatabaseService.loadDataToDatabase();
    const stats = await questionDatabaseService.getDataStats();
    
    res.status(200).json({
      success: true,
      message: 'Data loaded to database successfully',
      stats: stats,
      count: result.length
    });
  } catch (error) {
    console.error('Error loading data to database:', error);
    res.status(500).json({
      success: false,
      message: 'Error loading data to database',
      error: error.message
    });
  }
};

// Get data statistics
exports.getStats = async (req, res) => {
  try {
    const stats = await questionDatabaseService.getDataStats();
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error getting stats:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving statistics'
    });
  }
};

// Add new question
exports.addQuestion = async (req, res) => {
  try {
    const question = await questionDatabaseService.addQuestion(req.body);
    res.status(201).json({
      success: true,
      message: 'Question added successfully',
      data: question
    });
  } catch (error) {
    console.error('Error adding question:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding question'
    });
  }
};

// Update question
exports.updateQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const question = await questionDatabaseService.updateQuestion(id, req.body);
    
    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Question updated successfully',
      data: question
    });
  } catch (error) {
    console.error('Error updating question:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating question'
    });
  }
};

// Delete question
exports.deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const question = await questionDatabaseService.deleteQuestion(id);
    
    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Question deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting question:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting question'
    });
  }
};
