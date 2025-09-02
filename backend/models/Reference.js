// backend/models/Reference.js
const mongoose = require('mongoose');

const StepSchema = new mongoose.Schema({
  name: { type: String, required: true },                   // Step name (e.g., "Arrest and Bail")
  sections: [{ type: String }],                             // Sections in this step
  tags: [{ type: String }]                                   // Tags for frontend filtering
});

const ReferenceSchema = new mongoose.Schema({
  steps: [StepSchema]                                       // Array of steps
});

module.exports = mongoose.model('Reference', ReferenceSchema);
