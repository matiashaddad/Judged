const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  query_key: {
    type: String,
    required: true,
    unique: true
  },
  query_as_question: {
    type: String,
    required: true
  },
  query_as_statement: {
    type: String,
    required: true
  },
  all_corresponding_steps: [{
    type: String
  }],
  query_ids: [{
    type: Number
  }],
  county_change_answer: {
    type: Boolean,
    default: false
  },
  step_change_question_wording: {
    type: Boolean,
    default: false
  },
  step_change_answer: {
    type: Boolean,
    default: false
  },
  tags: [{
    type: String
  }],
  user_directed_to_third_party: {
    type: Boolean,
    default: false
  },
  response: { type: String, default: "This is a dummy data" },
  // Store the nested ID objects as a mixed type
  question_data: {
    type: mongoose.Schema.Types.Mixed
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  updated_at: {
    type: Date,
    default: Date.now
  }
});

// Create indexes for better performance
QuestionSchema.index({ tags: 1 });
QuestionSchema.index({ all_corresponding_steps: 1 });

// Create text index for search functionality
QuestionSchema.index({ 
  query_as_question: 'text', 
  query_as_statement: 'text',
  tags: 'text'
}, {
  name: 'text_search_index',
  weights: {
    query_as_question: 10,
    query_as_statement: 5,
    tags: 3
  }
});

module.exports = mongoose.model('Question', QuestionSchema);
