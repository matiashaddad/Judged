const fs = require('fs');
const path = require('path');

class QuestionDataService {
  constructor() {
    this.dataPath = path.join(__dirname, '../formattedData.json');
    this.questionsData = null;
    this.loadData();
  }

  // Load data from JSON file and transform it
  loadData() {
    try {
      const rawData = fs.readFileSync(this.dataPath, 'utf8');
      const parsedData = JSON.parse(rawData);
      
      // Transform the data structure to match what the service expects
      this.questionsData = this.transformData(parsedData);
      
      console.log('✅ Questions data loaded successfully');
      console.log(`📊 Loaded ${this.questionsData.length} questions`);
    } catch (error) {
      console.error('❌ Error loading questions data:', error);
      this.questionsData = [];
    }
  }

  // Transform the data structure
  transformData(parsedData) {
    const transformedData = [];
    
    // Handle the array structure
    if (Array.isArray(parsedData)) {
      parsedData.forEach(item => {
        // Extract each query from the object
        Object.keys(item).forEach(queryKey => {
          if (queryKey.startsWith('query_')) {
            const questionData = item[queryKey];
            transformedData.push({
              query_key: queryKey,
              response: questionData.response || "This is a dummy data",
              ...questionData
            });
          }
        });
      });
    }
    
    return transformedData;
  }

  // Get all questions
  getAllQuestions() {
    return this.questionsData;
  }

  // Get question by query key
  getQuestionByKey(queryKey) {
    return this.questionsData.find(q => q.query_key === queryKey);
  }

  // Search questions by tags
  searchQuestionsByTags(tags) {
    if (!Array.isArray(tags)) tags = [tags];
    return this.questionsData.filter(q => 
      q.tags && q.tags.some(tag => tags.includes(tag))
    );
  }

  // Search questions by steps
  searchQuestionsBySteps(steps) {
    if (!Array.isArray(steps)) steps = [steps];
    return this.questionsData.filter(q => 
      q.all_corresponding_steps && 
      q.all_corresponding_steps.some(step => steps.includes(step))
    );
  }

  // Search questions by text
  searchQuestionsByText(searchText) {
    const lowerSearch = searchText.toLowerCase();
    return this.questionsData.filter(q => 
      q.query_as_question.toLowerCase().includes(lowerSearch) ||
      q.query_as_statement.toLowerCase().includes(lowerSearch) ||
      (q.tags && q.tags.some(tag => tag.toLowerCase().includes(lowerSearch)))
    );
  }

  // Get questions for specific step
  getQuestionsForStep(step) {
    return this.questionsData.filter(q => 
      q.all_corresponding_steps && q.all_corresponding_steps.includes(step)
    );
  }

  // Get all available steps
  getAllSteps() {
    const steps = new Set();
    this.questionsData.forEach(q => {
      if (q.all_corresponding_steps) {
        q.all_corresponding_steps.forEach(step => steps.add(step));
      }
    });
    return Array.from(steps);
  }

  // Get all available tags
  getAllTags() {
    const tags = new Set();
    this.questionsData.forEach(q => {
      if (q.tags) {
        q.tags.forEach(tag => tags.add(tag));
      }
    });
    return Array.from(tags);
  }

  // Reload data (in development)
  reloadData() {
    console.log('🔄 Reloading questions data...');
    this.loadData();
    return this.questionsData;
  }

  // Get data statistics
  getDataStats() {
    return {
      totalQuestions: this.questionsData.length,
      totalSteps: this.getAllSteps().length,
      totalTags: this.getAllTags().length,
      steps: this.getAllSteps(),
      tags: this.getAllTags(),
      availableQueries: this.questionsData.map(q => q.query_key)
    };
  }
}

module.exports = new QuestionDataService();
