const pool = require('../config/db');
const { RecoveryLog, AIAnalysis, MedicalRecord } = require('../models/mongo/schemas');

// ==========================
// ANALYTICS & REPORTS CONTROLLER
// ==========================
const getPatientAnalytics = async (req, res) => {
  try {
    const { patientId } = req.params;

    // Fetch recovery logs for charts & trend analysis
    const recoveryLogs = await RecoveryLog.find({ patient_id: patientId }).sort({ log_date: 1 }).limit(30);
    
    // Fetch latest AI analysis
    const latestAI = await AIAnalysis.findOne({ patient_id: patientId }).sort({ timestamp: -1 });

    // Fetch medication count
    const [meds] = await pool.query('SELECT COUNT(*) as total FROM medications WHERE patient_id = ?', [patientId]);

    // Fetch appointment count
    const [appointments] = await pool.query('SELECT COUNT(*) as total FROM appointments WHERE patient_id = ?', [patientId]);

    // Compute average pain and mobility
    let avgPain = 0;
    let avgMobility = 0;
    if (recoveryLogs.length > 0) {
      const totalPain = recoveryLogs.reduce((acc, log) => acc + log.pain_level, 0);
      const totalMobility = recoveryLogs.reduce((acc, log) => acc + log.mobility_score, 0);
      avgPain = parseFloat((totalPain / recoveryLogs.length).toFixed(1));
      avgMobility = parseFloat((totalMobility / recoveryLogs.length).toFixed(1));
    }

    res.json({
      success: true,
      analytics: {
        totalLogs: recoveryLogs.length,
        averagePainLevel: avgPain,
        averageMobilityScore: avgMobility,
        activeMedications: meds[0].total,
        totalAppointments: appointments[0].total,
        latestAIAnalysis: latestAI || null,
        recoveryTrendData: recoveryLogs.map(l => ({
          date: l.log_date.toISOString().split('T')[0],
          pain: l.pain_level,
          mobility: l.mobility_score,
          mood: l.mood_score
        }))
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error generating patient analytics', error: error.message });
  }
};

const generatePDFReport = async (req, res) => {
  try {
    const { patientId } = req.params;

    // Fetch patient info from MySQL
    const [patients] = await pool.query('SELECT * FROM patients WHERE id = ?', [patientId]);
    if (patients.length === 0) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }
    const patient = patients[0];

    // Fetch medical records & recovery logs
    const records = await MedicalRecord.find({ patient_id: patientId });
    const logs = await RecoveryLog.find({ patient_id: patientId }).sort({ log_date: -1 }).limit(5);
    const latestAI = await AIAnalysis.findOne({ patient_id: patientId }).sort({ timestamp: -1 });

    // Return structured JSON report data for frontend PDF generation (Chart.js / window.print)
    res.json({
      success: true,
      reportTitle: 'ReVive AI - Official Post-Accident Recovery & Health Report',
      generatedAt: new Date(),
      patient: {
        name: `${patient.first_name} ${patient.last_name}`,
        dob: patient.date_of_birth,
        gender: patient.gender,
        phone: patient.phone,
        emergencyContact: patient.emergency_contact
      },
      medicalRecordsCount: records.length,
      recentRecoveryLogs: logs,
      aiSummary: latestAI ? {
        riskCategory: latestAI.prediction_result,
        confidence: latestAI.confidence_score,
        explanation: latestAI.explanation,
        timestamp: latestAI.timestamp
      } : 'No AI analysis recorded yet.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error generating report data', error: error.message });
  }
};

module.exports = { getPatientAnalytics, generatePDFReport };
