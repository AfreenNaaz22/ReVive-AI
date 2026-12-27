const { MedicalRecord, RehabilitationPlan, RecoveryLog, AIAnalysis, PatientNote } = require('../models/mongo/schemas');
const pool = require('../config/db');
const { trainRecoveryModel, runInference } = require('../services/tfModelService');
const { categorizeNote } = require('../services/nlpService');

// ==========================
// MEDICAL RECORDS CONTROLLERS (MongoDB)
// ==========================
const getMedicalRecords = async (req, res) => {
  try {
    const { patientId } = req.params;
    const records = await MedicalRecord.find({ patient_id: patientId }).sort({ created_at: -1 });
    res.json({ success: true, count: records.length, records });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching medical records', error: error.message });
  }
};

const createMedicalRecord = async (req, res) => {
  try {
    const { patient_id, doctor_id, record_type, title, description, attachments, tags } = req.body;
    const record = new MedicalRecord({
      patient_id,
      doctor_id,
      record_type,
      title,
      description,
      attachments,
      tags
    });
    await record.save();
    res.status(201).json({ success: true, message: 'Medical record created successfully', record });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating medical record', error: error.message });
  }
};

// ==========================
// MEDICATION CONTROLLERS (MySQL)
// ==========================
const getMedications = async (req, res) => {
  try {
    const { patientId } = req.params;
    const [medications] = await pool.query('SELECT * FROM medications WHERE patient_id = ?', [patientId]);
    res.json({ success: true, count: medications.length, medications });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching medications', error: error.message });
  }
};

const createMedication = async (req, res) => {
  try {
    const { patient_id, doctor_id, medicine_name, dosage, frequency, start_date, end_date, instructions } = req.body;
    const [result] = await pool.query(
      `INSERT INTO medications (patient_id, doctor_id, medicine_name, dosage, frequency, start_date, end_date, instructions) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [patient_id, doctor_id || null, medicine_name, dosage, frequency, start_date, end_date, instructions || null]
    );
    res.status(201).json({ success: true, message: 'Medication prescribed successfully', medicationId: result.insertId });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error prescribing medication', error: error.message });
  }
};

// ==========================
// AI & NLP CONTROLLERS
// ==========================
const runPatientAIAnalysis = async (req, res) => {
  try {
    const { patient_id, pain_level, mobility_score, mood_score, adherence_rate } = req.body;
    
    // Train / Run TensorFlow.js model
    const model = await trainRecoveryModel();
    const features = [parseFloat(pain_level), parseFloat(mobility_score), parseFloat(mood_score), parseFloat(adherence_rate)];
    const analysisResult = await runInference(model, features);

    // Save to MongoDB AIAnalysis collection
    const aiRecord = new AIAnalysis({
      patient_id,
      input_features: { pain_level, mobility_score, mood_score, adherence_rate },
      prediction_result: analysisResult.prediction,
      confidence_score: analysisResult.confidence,
      explanation: analysisResult.explanation
    });
    await aiRecord.save();

    res.json({
      success: true,
      message: 'AI recovery classification executed successfully',
      analysis: aiRecord
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error executing AI analysis', error: error.message });
  }
};

const submitPatientNoteNLP = async (req, res) => {
  try {
    const { patient_id, raw_text } = req.body;
    if (!raw_text) {
      return res.status(400).json({ success: false, message: 'Note text is required' });
    }

    const nlpResult = categorizeNote(raw_text);

    const noteRecord = new PatientNote({
      patient_id,
      raw_text,
      nlp_category: nlpResult.category,
      sentiment_score: nlpResult.sentimentScore,
      keywords: nlpResult.keywords
    });
    await noteRecord.save();

    res.status(201).json({
      success: true,
      message: 'Note categorized successfully via NLP',
      note: noteRecord
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error processing NLP note', error: error.message });
  }
};

module.exports = {
  getMedicalRecords,
  createMedicalRecord,
  getMedications,
  createMedication,
  runPatientAIAnalysis,
  submitPatientNoteNLP
};
