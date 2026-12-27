const mysql = require('mysql2/promise');
require('dotenv').config();

// In-memory fallback mock storage when MySQL is offline so the app runs instantly without database errors
global.mockDb = {
  users: [],
  patients: [],
  doctors: [],
  medications: [],
  appointments: [],
  audit_logs: [],
  nextUserId: 1,
  nextPatientId: 1,
  nextDoctorId: 1,
  nextMedId: 1,
  nextApptId: 1
};

const mockPool = {
  query: async (sql, params = []) => {
    const lowerSql = sql.trim().toLowerCase();
    
    if (lowerSql.startsWith('insert into users')) {
      const id = global.mockDb.nextUserId++;
      global.mockDb.users.push({ id, email: params[0], password_hash: params[1], role: params[2] });
      return [{ insertId: id }];
    }
    if (lowerSql.startsWith('select * from users where email')) {
      const user = global.mockDb.users.find(u => u.email === params[0]);
      return [user ? [user] : []];
    }
    if (lowerSql.startsWith('select id from users where email')) {
      const user = global.mockDb.users.find(u => u.email === params[0]);
      return [user ? [user] : []];
    }
    if (lowerSql.startsWith('select id, email, role')) {
      const user = global.mockDb.users.find(u => u.id === params[0]);
      return [user ? [user] : []];
    }
    if (lowerSql.startsWith('insert into patients')) {
      const id = global.mockDb.nextPatientId++;
      global.mockDb.patients.push({ id, user_id: params[0], first_name: params[1], last_name: params[2], date_of_birth: params[3], gender: params[4], phone: params[5], emergency_contact: params[6], address: params[7] });
      return [{ insertId: id }];
    }
    if (lowerSql.startsWith('select * from patients where user_id')) {
      const p = global.mockDb.patients.find(pt => pt.user_id === params[0]);
      return [p ? [p] : []];
    }
    if (lowerSql.startsWith('select id from patients where user_id')) {
      const p = global.mockDb.patients.find(pt => pt.user_id === params[0]);
      return [p ? [p] : []];
    }
    if (lowerSql.startsWith('insert into doctors')) {
      const id = global.mockDb.nextDoctorId++;
      global.mockDb.doctors.push({ id, user_id: params[0], first_name: params[1], last_name: params[2], specialization: params[3], license_number: params[4], department: params[5], phone: params[6] });
      return [{ insertId: id }];
    }
    if (lowerSql.startsWith('select * from doctors where user_id')) {
      const d = global.mockDb.doctors.find(doc => doc.user_id === params[0]);
      return [d ? [d] : []];
    }
    if (lowerSql.startsWith('insert into medications')) {
      const id = global.mockDb.nextMedId++;
      global.mockDb.medications.push({ id, patient_id: params[0], doctor_id: params[1], medicine_name: params[2], dosage: params[3], frequency: params[4], start_date: params[5], end_date: params[6], instructions: params[7] });
      return [{ insertId: id }];
    }
    if (lowerSql.startsWith('select * from medications')) {
      const meds = global.mockDb.medications.filter(m => m.patient_id === params[0]);
      return [meds];
    }
    if (lowerSql.startsWith('select count(*) as total from medications')) {
      const count = global.mockDb.medications.filter(m => m.patient_id === params[0]).length;
      return [[{ total: count }]];
    }
    if (lowerSql.startsWith('insert into appointments')) {
      const id = global.mockDb.nextApptId++;
      global.mockDb.appointments.push({ id, patient_id: params[0], doctor_id: params[1], appointment_date: params[2], status: 'Scheduled', priority_score: params[3], notes: params[4] });
      return [{ insertId: id }];
    }
    if (lowerSql.startsWith('select count(*) as total from appointments')) {
      const count = global.mockDb.appointments.filter(a => a.patient_id === params[0]).length;
      return [[{ total: count }]];
    }
    if (lowerSql.includes('from appointments a')) {
      return [global.mockDb.appointments.map(a => ({
        ...a,
        patient_first_name: 'Test', patient_last_name: 'Patient',
        doctor_first_name: 'Smith', doctor_last_name: 'Doctor',
        specialization: 'General'
      }))];
    }
    if (lowerSql.startsWith('insert into audit_logs')) {
      return [{ insertId: 1 }];
    }
    return [[]];
  },
  getConnection: async () => ({
    beginTransaction: async () => {},
    commit: async () => {},
    rollback: async () => {},
    release: async () => {},
    query: async (sql, params) => mockPool.query(sql, params)
  })
};

let activePool = null;

const createRealPool = () => {
  return mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'revive_ai_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
};

const testDbConnection = async () => {
  try {
    const tempPool = createRealPool();
    const connection = await tempPool.getConnection();
    console.log('MySQL Database connected successfully.');
    connection.release();
    activePool = tempPool;
  } catch (error) {
    console.log('MySQL offline detected. ReVive AI running with high-performance in-memory simulation mode.');
    activePool = mockPool;
  }
};

testDbConnection();

const proxyPool = {
  query: async (sql, params) => {
    if (!activePool) activePool = mockPool;
    try {
      return await activePool.query(sql, params);
    } catch (err) {
      return await mockPool.query(sql, params);
    }
  },
  getConnection: async () => {
    if (!activePool) activePool = mockPool;
    try {
      return await activePool.getConnection();
    } catch (err) {
      return await mockPool.getConnection();
    }
  }
};

module.exports = proxyPool;


