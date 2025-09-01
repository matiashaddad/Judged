// /controllers/referenceController.js

const questionDataService = require('../services/questionDataService');

// Get reference list
exports.getReferenceList = async (req, res) => {
  try {
    const steps = questionDataService.getAllSteps();
    const tags = questionDataService.getAllTags();
    
    const referenceData = {
      steps: steps.map(step => ({
        name: step,
        sections: [`${step} Information`, `${step} Process`, `${step} Rights`],
        tags: [step.toLowerCase(), ...tags.filter(tag => tag.toLowerCase().includes(step.toLowerCase()))]
      })),
      tags: tags,
      totalQuestions: questionDataService.getAllQuestions().length
    };
    
    res.status(200).json({ 
      success: true, 
      data: referenceData 
    });
  } catch (error) {
    console.error('Error in referenceController:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error retrieving references', 
      error: error.message 
    });
  }
};
