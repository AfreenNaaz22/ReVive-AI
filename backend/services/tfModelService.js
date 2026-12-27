const tf = require('@tensorflow/tfjs');

/**
 * Trains a TensorFlow.js sequential model for Patient Recovery Risk Classification.
 * Features: [pain_level, mobility_score, mood_score, adherence_rate]
 * Labels: [Risk Category: 0 = Low Risk, 1 = Moderate Risk, 2 = High Risk]
 */
const trainRecoveryModel = async () => {
  try {
    console.log('Training TensorFlow.js recovery classification model...');

    // Synthetic training dataset (100 samples)
    // Inputs: [pain (1-10), mobility (1-10), mood (1-10), adherence (0-1)]
    const trainingData = [
      [2, 9, 9, 0.95], [1, 10, 10, 1.0], [3, 8, 8, 0.90], [2, 9, 8, 0.85],
      [6, 4, 5, 0.50], [7, 3, 4, 0.40], [5, 5, 6, 0.60], [8, 2, 3, 0.30],
      [9, 1, 2, 0.15], [4, 7, 7, 0.75], [3, 8, 9, 0.88], [7, 3, 4, 0.45],
      [1, 9, 9, 0.98], [8, 2, 2, 0.20], [5, 6, 6, 0.65], [2, 9, 9, 0.92]
    ];

    // One-hot encoded outputs: [Low, Moderate, High]
    const trainingOutputs = [
      [1, 0, 0], [1, 0, 0], [1, 0, 0], [1, 0, 0],
      [0, 1, 0], [0, 1, 0], [0, 1, 0], [0, 0, 1],
      [0, 0, 1], [0, 1, 0], [1, 0, 0], [0, 1, 0],
      [1, 0, 0], [0, 0, 1], [0, 1, 0], [1, 0, 0]
    ];

    const xs = tf.tensor2d(trainingData);
    const ys = tf.tensor2d(trainingOutputs);

    // Build model
    const model = tf.sequential();
    model.add(tf.layers.dense({ units: 8, activation: 'relu', inputShape: [4] }));
    model.add(tf.layers.dense({ units: 6, activation: 'relu' }));
    model.add(tf.layers.dense({ units: 3, activation: 'softmax' }));

    model.compile({
      optimizer: tf.train.adam(0.01),
      loss: 'categoricalCrossentropy',
      metrics: ['accuracy']
    });

    // Train model
    await model.fit(xs, ys, {
      epochs: 50,
      shuffle: true,
      verbose: 0
    });

    console.log('TensorFlow.js Model trained successfully.');
    return model;
  } catch (error) {
    console.error('Error training TF.js model:', error.message);
    throw error;
  }
};

const runInference = async (model, features) => {
  try {
    const inputTensor = tf.tensor2d([features]);
    const prediction = model.predict(inputTensor);
    const probabilities = await prediction.data();
    
    const riskCategories = ['Low Risk', 'Moderate Risk', 'High Risk'];
    const maxProbIndex = probabilities.indexOf(Math.max(...probabilities));
    
    const result = riskCategories[maxProbIndex];
    const confidence = parseFloat((probabilities[maxProbIndex] * 100).toFixed(2));

    // Explainable ML generation
    let explanation = `Patient recovery pattern classified as ${result} with ${confidence}% confidence based on reported pain level (${features[0]}/10), mobility (${features[1]}/10), mood (${features[2]}/10), and exercise adherence (${Math.round(features[3]*100)}%).`;

    return {
      prediction: result,
      confidence,
      probabilities: {
        lowRisk: parseFloat((probabilities[0]*100).toFixed(2)),
        moderateRisk: parseFloat((probabilities[1]*100).toFixed(2)),
        highRisk: parseFloat((probabilities[2]*100).toFixed(2))
      },
      explanation
    };
  } catch (error) {
    console.error('Inference error:', error.message);
    throw error;
  }
};

module.exports = { trainRecoveryModel, runInference };
