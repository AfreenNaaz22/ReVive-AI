const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectMongoDB = require('./config/mongoose');
const { initMySQLTables } = require('./models/mysql/initTables');
const authRoutes = require('./routes/authRoutes');
const healthcareRoutes = require('./routes/healthcareRoutes');
const rehabAppointmentRoutes = require('./routes/rehabAppointmentRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect Databases & Initialize Tables
connectMongoDB();
initMySQLTables();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/healthcare', healthcareRoutes);
app.use('/api/rehab-appointments', rehabAppointmentRoutes);
app.use('/api/analytics', analyticsRoutes);

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to ReVive AI Backend API (Intelligent Post-Accident Recovery System)'
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`ReVive AI Server running on port ${PORT}`);
});

module.exports = app;



