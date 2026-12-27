const express = require('express');
const router = express.Router();
const {
  getAppointments,
  bookAppointment,
  getRehabPlans,
  createRehabPlan,
  logRecoveryDaily,
  getRecoveryLogs
} = require('../controllers/rehabAppointmentController');
const { verifyToken } = require('../middleware/authMiddleware');

router.get('/appointments', verifyToken, getAppointments);
router.post('/appointments', verifyToken, bookAppointment);

router.get('/rehab-plans/:patientId', verifyToken, getRehabPlans);
router.post('/rehab-plans', verifyToken, createRehabPlan);

router.get('/recovery-logs/:patientId', verifyToken, getRecoveryLogs);
router.post('/recovery-logs', verifyToken, logRecoveryDaily);

module.exports = router;
