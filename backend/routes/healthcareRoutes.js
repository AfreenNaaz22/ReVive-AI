const express = require('express');
const router = express.Router();
const {
  getMedicalRecords,
  createMedicalRecord,
  getMedications,
  createMedication,
  runPatientAIAnalysis,
  submitPatientNoteNLP
} = require('../controllers/healthcareController');
const { verifyToken } = require('../middleware/authMiddleware');

router.get('/medical-records/:patientId', verifyToken, getMedicalRecords);
router.post('/medical-records', verifyToken, createMedicalRecord);

router.get('/medications/:patientId', verifyToken, getMedications);
router.post('/medications', verifyToken, createMedication);

router.post('/ai/classify', verifyToken, runPatientAIAnalysis);
router.post('/nlp/categorize', verifyToken, submitPatientNoteNLP);

module.exports = router;
