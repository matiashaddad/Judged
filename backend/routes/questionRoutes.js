// /routes/questionRoutes.js

const express = require('express');
const router = express.Router();
const questionController = require('../controllers/questionController');

// Specific routes FIRST
router.get('/test', (req, res) => res.status(200).json({ message: 'Question routes working!' }));
router.get('/test-database', questionController.testDatabase);
router.get('/steps/list', questionController.getSteps);
router.get('/tags/list', questionController.getTags);
router.get('/stats/overview', questionController.getStats);
router.post('/load-to-database', questionController.loadDataToDatabase);

// Collection search
router.get('/', questionController.searchQuestions);

// Dynamic LAST
router.get('/:id', questionController.getQuestionById);

// CRUD (if you keep them)
router.post('/', questionController.addQuestion);
router.put('/:id', questionController.updateQuestion);
router.delete('/:id', questionController.deleteQuestion);

module.exports = router;
