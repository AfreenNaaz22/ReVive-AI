const pool = require('../config/db');
const { RehabilitationPlan, RecoveryLog } = require('../models/mongo/schemas');

// ==========================
// APPOINTMENT CONTROLLERS (MySQL)
// ==========================
const getAppointments = async (req, res) => {
  try {
    const { userId, role } = req.user;
    let query = `
      SELECT a.*, 
             p.first_name AS patient_first_name, p.last_name AS patient_last_name,
             d.first_name AS doctor_first_name, d.last_name AS doctor_last_name, d.specialization
      FROM appointments a
      JOIN patients p ON a.patient_id = p.id
      JOIN doctors d ON a.doctor_id = d.id
    `;
    
    let params = [];
    if (role === 'patient') {
      // Find patient id for user
      const [patients] = await pool.query('SELECT id FROM patients WHERE user_id = ?', [req.user.id]);
      if (patients.length === 0) return res.status(404).json({ success: false, message: 'Patient profile not found' });
      query += ' WHERE a.patient_id = ?';
      params.push(patients[0].id);
    } else if (role === 'doctor') {
      const [doctors] = await pool.query('SELECT id FROM doctors WHERE user_id = ?', [req.user.id]);
      if (doctors.length === 0) return res.status(404).json({ success: false, message: 'Doctor profile not found' });
      query += ' WHERE a.doctor_id = ?';
      params.push(doctors[0].id);
    }

    query += ' ORDER BY a.appointment_date ASC';
    const [appointments] = await pool.query(query, params);

    res.json({ success: true, count: appointments.length, appointments });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching appointments', error: error.message });
  }
};

const bookAppointment = async (req, res) => {
  try {
    const { patient_id, doctor_id, appointment_date, urgency_level, notes } = req.body;
    
    // Compute priority score (matching C++ scheduling algorithm logic)
    // Priority Score = (Urgency Level * 20) + (Default waiting factor)
    const priorityScore = (parseInt(urgency_level) || 3) * 20;

    const [result] = await pool.query(
      `INSERT INTO appointments (patient_id, doctor_id, appointment_date, status, priority_score, notes) 
       VALUES (?, ?, ?, 'Scheduled', ?, ?)`,
      [patient_id, doctor_id, appointment_date, priorityScore, notes || null]
    );

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully with priority triage',
      appointmentId: result.insertId,
      priorityScore
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error booking appointment', error: error.message });
  }
};

// ==========================
// REHABILITATION CONTROLLERS (MongoDB)
// ==========================
const getRehabPlans = async (req, res) => {
  try {
    const { patientId } = req.params;
    const plans = await RehabilitationPlan.find({ patient_id: patientId }).sort({ created_at: -1 });
    res.json({ success: true, count: plans.length, plans });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching rehabilitation plans', error: error.message });
  }
};

const createRehabPlan = async (req, res) => {
  try {
    const { patient_id, doctor_id, plan_title, diagnosis, target_completion_date, exercises } = req.body;
    const plan = new RehabilitationPlan({
      patient_id,
      doctor_id,
      plan_title,
      diagnosis,
      target_completion_date,
      exercises
    });
    await plan.save();
    res.status(201).json({ success: true, message: 'Rehabilitation plan created successfully', plan });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating rehab plan', error: error.message });
  }
};

const logRecoveryDaily = async (req, res) => {
  try {
    const { patient_id, pain_level, mobility_score, mood_score, completed_exercises, notes } = req.body;
    const log = new RecoveryLog({
      patient_id,
      pain_level,
      mobility_score,
      mood_score,
      completed_exercises,
      notes
    });
    await log.save();
    res.status(201).json({ success: true, message: 'Recovery daily log saved successfully', log });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error saving recovery log', error: error.message });
  }
};

const getRecoveryLogs = async (req, res) => {
  try {
    const { patientId } = req.params;
    const logs = await RecoveryLog.find({ patient_id: patientId }).sort({ log_date: -1 });
    res.json({ success: true, count: logs.length, logs });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching recovery logs', error: error.message });
  }
};

module.exports = {
  getAppointments,
  bookAppointment,
  getRehabPlans,
  createRehabPlan,
  logRecoveryDaily,
  getRecoveryLogs
};
