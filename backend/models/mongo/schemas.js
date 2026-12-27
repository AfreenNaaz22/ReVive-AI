const mongoose = require('mongoose');

const MedicalRecordSchema = new mongoose.Schema({
  patient_id: { type: Number, required: true, index: true },
  doctor_id: { type: Number },
  record_type: { type: String, required: true }, // e.g., 'Discharge Summary', 'Lab Report', 'Surgery Note'
  title: { type: String, required: true },
  description: { type: String },
  attachments: [{
    file_name: String,
    file_url: String,
    uploaded_at: { type: Date, default: Date.now }
  }],
  tags: [String],
  created_at: { type: Date, default: Date.now }
});

const RehabilitationPlanSchema = new mongoose.Schema({
  patient_id: { type: Number, required: true, index: true },
  doctor_id: { type: Number },
  plan_title: { type: String, required: true },
  diagnosis: { type: String },
  target_completion_date: { type: Date },
  exercises: [{
    exercise_name: { type: String, required: true },
    sets: Number,
    reps: Number,
    frequency_per_day: Number,
    status: { type: String, enum: ['Active', 'Completed'], default: 'Active' }
  }],
  created_at: { type: Date, default: Date.now }
});

const RecoveryLogSchema = new mongoose.Schema({
  patient_id: { type: Number, required: true, index: true },
  log_date: { type: Date, default: Date.now },
  pain_level: { type: Number, min: 1, max: 10, required: true },
  mobility_score: { type: Number, min: 1, max: 10, required: true },
  mood_score: { type: Number, min: 1, max: 10, required: true },
  completed_exercises: [String],
  notes: { type: String }
});

const AIAnalysisSchema = new mongoose.Schema({
  patient_id: { type: Number, required: true, index: true },
  model_name: { type: String, default: 'TensorFlow.js Recovery Classifier' },
  input_features: { type: Object, required: true },
  prediction_result: { type: String, required: true },
  confidence_score: { type: Number, required: true },
  explanation: { type: String },
  timestamp: { type: Date, default: Date.now }
});

const PatientNoteSchema = new mongoose.Schema({
  patient_id: { type: Number, required: true, index: true },
  raw_text: { type: String, required: true },
  nlp_category: { type: String },
  sentiment_score: { type: Number },
  keywords: [String],
  created_at: { type: Date, default: Date.now }
});

module.exports = {
  MedicalRecord: mongoose.model('MedicalRecord', MedicalRecordSchema),
  RehabilitationPlan: mongoose.model('RehabilitationPlan', RehabilitationPlanSchema),
  RecoveryLog: mongoose.model('RecoveryLog', RecoveryLogSchema),
  AIAnalysis: mongoose.model('AIAnalysis', AIAnalysisSchema),
  PatientNote: mongoose.model('PatientNote', PatientNoteSchema)
};
