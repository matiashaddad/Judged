const Question = require('../models/Question');
const fs = require('fs');
const path = require('path');

class QuestionDatabaseService {
  constructor() {
    this.dataPath = path.join(__dirname, '../formattedData.json');
  }

  // Load data from JSON and save to MongoDB
  async loadDataToDatabase() {
    try {
      console.log('🔄 Loading data from JSON to MongoDB...');
      
      // Check if file exists
      if (!fs.existsSync(this.dataPath)) {
        throw new Error(`Data file not found at: ${this.dataPath}`);
      }
      
      const rawData = fs.readFileSync(this.dataPath, 'utf8');
      const parsedData = JSON.parse(rawData);
      
      console.log('📄 JSON data parsed successfully');
      
      // Drop existing collection to remove problematic indexes
      try {
        await Question.collection.drop();
        console.log('🗑️ Dropped existing collection');
      } catch (dropError) {
        console.log('ℹ️ Collection did not exist or could not be dropped');
      }
      
      // Transform and save data
      const transformedData = this.transformData(parsedData);
      console.log(`🔄 Transformed ${transformedData.length} questions`);
      
      // Insert new data
      const result = await Question.insertMany(transformedData);
      console.log(`✅ Successfully loaded ${result.length} questions to MongoDB`);
      
      // Create text index after data insertion
      try {
        await Question.collection.createIndex({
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
        console.log('🔍 Text search index created successfully');
      } catch (indexError) {
        console.log('⚠️ Text index creation failed (might already exist):', indexError.message);
      }
      
      return result;
    } catch (error) {
      console.error('❌ Error loading data to database:', error);
      throw error;
    }
  }

  // Transform the data structure
  transformData(parsedData) {
    const transformedData = [];
    
    try {
      if (Array.isArray(parsedData)) {
        parsedData.forEach((item, index) => {
          Object.keys(item).forEach(queryKey => {
            if (queryKey.startsWith('query_')) {
              const questionData = item[queryKey];
              
              // Extract nested ID objects
              const questionDataObj = {};
              Object.keys(questionData).forEach(key => {
                if (key.startsWith('id_')) {
                  questionDataObj[key] = questionData[key];
                }
              });
              
              const transformedQuestion = {
                query_key: queryKey,
                query_as_question: questionData.query_as_question || '',
                query_as_statement: questionData.query_as_statement || '',
                all_corresponding_steps: questionData.all_corresponding_steps || [],
                query_ids: questionData.query_ids || [],
                county_change_answer: questionData.county_change_answer || false,
                step_change_question_wording: questionData.step_change_question_wording || false,
                step_change_answer: questionData.step_change_answer || false,
                tags: questionData.tags || [],
                user_directed_to_third_party: questionData.user_directed_to_third_party || false,
                response: questionData.response || "This is a dummy data",
                question_data: questionDataObj
              };
              
              transformedData.push(transformedQuestion);
            }
          });
        });
      }
      
      console.log(`🔄 Transformation complete: ${transformedData.length} questions processed`);
      return transformedData;
    } catch (error) {
      console.error('❌ Error transforming data:', error);
      throw new Error(`Data transformation failed: ${error.message}`);
    }
  }

  // Get all questions
  async getAllQuestions() {
    return await Question.find({}).sort({ query_key: 1 });
  }

  // Get question by query key
  async getQuestionByKey(queryKey) {
    return await Question.findOne({ query_key: queryKey });
  }

  // Search questions by tags
  async searchQuestionsByTags(tags) {
    if (!Array.isArray(tags)) tags = [tags];
    return await Question.find({ tags: { $in: tags } });
  }

  // Search questions by steps
  async searchQuestionsBySteps(steps) {
    if (!Array.isArray(steps)) steps = [steps];
    return await Question.find({ all_corresponding_steps: { $in: steps } });
  }

  // Search questions by text (improved)
  async searchQuestionsByText(searchText) {
    try {
      // First try text search
      const textResults = await Question.find({
        $text: { $search: searchText }
      }).sort({ score: { $meta: "textScore" } });
      
      if (textResults.length > 0) {
        return textResults;
      }
      
      // Fallback to regex search if text search returns no results
      const regex = new RegExp(searchText, 'i');
      return await Question.find({
        $or: [
          { query_as_question: regex },
          { query_as_statement: regex },
          { tags: regex }
        ]
      });
    } catch (error) {
      console.error('Text search error, falling back to regex:', error);
      // Fallback to regex search
      const regex = new RegExp(searchText, 'i');
      return await Question.find({
        $or: [
          { query_as_question: regex },
          { query_as_statement: regex },
          { tags: regex }
        ]
      });
    }
  }

  // Get questions for specific step
  async getQuestionsForStep(step) {
    return await Question.find({ all_corresponding_steps: step });
  }

  // Get all available steps
  async getAllSteps() {
    const result = await Question.aggregate([
      { $unwind: '$all_corresponding_steps' },
      { $group: { _id: '$all_corresponding_steps' } },
      { $sort: { _id: 1 } }
    ]);
    return result.map(item => item._id);
  }

  // Get all available tags
  async getAllTags() {
    const result = await Question.aggregate([
      { $unwind: '$tags' },
      { $group: { _id: '$tags' } },
      { $sort: { _id: 1 } }
    ]);
    return result.map(item => item._id);
  }

  // Get data statistics
  async getDataStats() {
    const totalQuestions = await Question.countDocuments();
    const steps = await this.getAllSteps();
    const tags = await this.getAllTags();
    const availableQueries = await Question.distinct('query_key');
    
    return {
      totalQuestions,
      totalSteps: steps.length,
      totalTags: tags.length,
      steps,
      tags,
      availableQueries
    };
  }
// Stepped-level search inserted
  async searchStepped({ step, tags = [], county }) {
  const tagsArray = Array.isArray(tags)
    ? tags
    : String(tags || '')
        .split(',')
        .map(t => t.trim())
        .filter(Boolean);

  const stepLower = step ? String(step).toLowerCase() : '';
  const tagSet = new Set(tagsArray.map(t => t.toLowerCase()));

  // Narrow by top-level step to cut down documents; nested filter happens in-memory
  const docs = await Question.find(step ? { all_corresponding_steps: step } : {});
  const out = [];

  for (const doc of docs) {
    const qd = doc.question_data || {};
    for (const [idKey, val] of Object.entries(qd)) {
      if (!idKey.startsWith('id_')) continue;

      const steps = (val.corresponding_steps || []).map(s => String(s).toLowerCase());
      if (stepLower && !steps.includes(stepLower)) continue;

      const nestedTags = (val.tags_for_query || []).map(x => String(x));
      const hasTag =
        tagSet.size === 0 ? true : nestedTags.some(t => tagSet.has(t.toLowerCase()));
      if (!hasTag) continue;

      const priority =
        Array.isArray(val.corresponding_steps_priority_levels) &&
        val.corresponding_steps_priority_levels.length
          ? Number(val.corresponding_steps_priority_levels[0])
          : 1;

      const id = idKey.replace(/^id_/, '');
      const question = val.query_as_question || doc.query_as_question;

      // Answer: use stored response; county flag can customize if needed later
      let answer = doc.response || 'This is a dummy data';
      if (county && doc.county_change_answer) {
        // Optionally customize answer by county here
        answer = `${answer}`;
      }

      out.push({
        id: String(id),
        question,
        answer,
        tags: nestedTags,
        priority
      });
    }
  }

  // Sort by priority ascending
  out.sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999));
    return out;
  }
  
}

module.exports = new QuestionDatabaseService();



















































































  // // Update question
  // async updateQuestion(queryKey, updateData) {
  //   return await Question.findOneAndUpdate(
  //     { query_key: queryKey },
  //     { ...updateData, updated_at: new Date() },
  //     { new: true }
  //   );
  // }

  // // Add new question
  // async addQuestion(questionData) {
  //   const question = new Question(questionData);
  //   return await question.save();
  // }

  // // Delete question
  // async deleteQuestion(queryKey) {
  //   return await Question.findOneAndDelete({ query_key: queryKey });
  // }