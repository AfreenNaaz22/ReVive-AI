/**
 * JavaScript-based NLP Note Categorizer for patient recovery journals.
 */
const categorizeNote = (text) => {
  const lowerText = text.toLowerCase();
  
  let category = 'General Recovery';
  let sentimentScore = 0.5; // neutral default
  const keywords = [];

  // Keyword matching & scoring rules
  const physicalKeywords = ['pain', 'ache', 'stiff', 'swelling', 'numb', 'surgery', 'wound', 'hurt', 'mobility', 'walk', 'joint'];
  const emotionalKeywords = ['sad', 'depressed', 'anxious', 'worried', 'happy', 'fear', 'stress', 'mood', 'crying'];
  const medicationKeywords = ['pill', 'medication', 'drug', 'dose', 'prescription', 'side effect', 'dizzy', 'nausea'];

  let physicalMatches = 0;
  let emotionalMatches = 0;
  let medicationMatches = 0;

  physicalKeywords.forEach(kw => {
    if (lowerText.includes(kw)) {
      physicalMatches++;
      keywords.push(kw);
    }
  });

  emotionalKeywords.forEach(kw => {
    if (lowerText.includes(kw)) {
      emotionalMatches++;
      keywords.push(kw);
    }
  });

  medicationKeywords.forEach(kw => {
    if (lowerText.includes(kw)) {
      medicationMatches++;
      keywords.push(kw);
    }
  });

  // Determine primary category
  if (physicalMatches >= emotionalMatches && physicalMatches >= medicationMatches && physicalMatches > 0) {
    category = 'Physical Complaint';
    sentimentScore = 0.3; // lower sentiment due to pain
  } else if (emotionalMatches > physicalMatches && emotionalMatches >= medicationMatches) {
    category = 'Emotional Distress';
    sentimentScore = 0.4;
  } else if (medicationMatches > physicalMatches && medicationMatches > emotionalMatches) {
    category = 'Medication Side Effect';
    sentimentScore = 0.45;
  } else {
    category = 'General Recovery Progress';
    sentimentScore = 0.8; // positive
  }

  return {
    category,
    sentimentScore,
    keywords: [...new Set(keywords)]
  };
};

module.exports = { categorizeNote };
