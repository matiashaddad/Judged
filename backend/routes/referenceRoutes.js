// /routes/referenceRoutes.js

const express = require('express');
const router = express.Router();
const referenceController = require('../controllers/referenceController');

// Route for retrieving the reference list (steps, sections, tags)
router.get('/', referenceController.getReferenceList);

module.exports = router;
