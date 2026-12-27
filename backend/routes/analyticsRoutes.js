const express = require('express');
const router = express.Router();
const { getPatientAnalytics, generatePDFReport } = require('../controllers/analyticsController');
const { verifyToken } = require('../middleware/authMiddleware');

router.get('/analytics/:patientId', verifyToken, getPatientAnalytics);
router.get('/report/:patientId', verifyToken, generatePDFReport);

module.exports = router;
