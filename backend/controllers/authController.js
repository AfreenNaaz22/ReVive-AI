const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

// Helper to generate JWT
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET || 'revive_ai_super_secret_jwt_key_2026',
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

// Register User (Patient, Doctor, Admin)
const register = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const { email, password, role, firstName, lastName, dateOfBirth, gender, phone, emergencyContact, address, specialization, licenseNumber, department } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ success: false, message: 'Please provide email, password, and role.' });
    }

    // Check if user already exists
    const [existingUsers] = await connection.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return res.status(400).json({ success: false, message: 'Email is already registered.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insert into users
    const [userResult] = await connection.query(
      'INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)',
      [email, hashedPassword, role]
    );
    const userId = userResult.insertId;

    // Insert profile based on role
    if (role === 'patient') {
      await connection.query(
        `INSERT INTO patients (user_id, first_name, last_name, date_of_birth, gender, phone, emergency_contact, address) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [userId, firstName || 'Patient', lastName || 'User', dateOfBirth || null, gender || 'Other', phone || null, emergencyContact || null, address || null]
      );
    } else if (role === 'doctor') {
      await connection.query(
        `INSERT INTO doctors (user_id, first_name, last_name, specialization, license_number, department, phone) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [userId, firstName || 'Doctor', lastName || 'User', specialization || 'General Medicine', licenseNumber || `LIC-${Date.now()}`, department || 'General', phone || null]
      );
    }

    // Audit log
    await connection.query(
      'INSERT INTO audit_logs (user_id, action, ip_address) VALUES (?, ?, ?)',
      [userId, `USER_REGISTERED_${role.toUpperCase()}`, req.ip || '127.0.0.1']
    );

    await connection.commit();
    connection.release();

    const token = generateToken({ id: userId, email, role });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: { id: userId, email, role }
    });

  } catch (error) {
    await connection.rollback();
    connection.release();
    console.error('Registration error:', error.message);
    res.status(500).json({ success: false, message: 'Server error during registration', error: error.message });
  }
};

// Login User
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password.' });
    }

    // Find user
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const user = users[0];

    // Check password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Audit log
    await pool.query(
      'INSERT INTO audit_logs (user_id, action, ip_address) VALUES (?, ?, ?)',
      [user.id, `USER_LOGIN_${user.role.toUpperCase()}`, req.ip || '127.0.0.1']
    );

    const token = generateToken(user);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: { id: user.id, email: user.email, role: user.role }
    });

  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ success: false, message: 'Server error during login', error: error.message });
  }
};

// Get current user profile
const getMe = async (req, res) => {
  try {
    const userId = req.user.id;
    const [users] = await pool.query('SELECT id, email, role, created_at FROM users WHERE id = ?', [userId]);
    
    if (users.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const user = users[0];
    let profile = null;

    if (user.role === 'patient') {
      const [patients] = await pool.query('SELECT * FROM patients WHERE user_id = ?', [userId]);
      profile = patients[0] || null;
    } else if (user.role === 'doctor') {
      const [doctors] = await pool.query('SELECT * FROM doctors WHERE user_id = ?', [userId]);
      profile = doctors[0] || null;
    }

    res.json({
      success: true,
      user,
      profile
    });

  } catch (error) {
    console.error('GetMe error:', error.message);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = { register, login, getMe };
