# ReVive AI: Intelligent Post-Accident Recovery Monitoring and Healthcare Management System

ReVive AI is a comprehensive, production-grade B.Tech final-year Computer Science project that provides a centralized healthcare platform for post-accident patient recovery monitoring, medical records, medication management, rehabilitation tracking, appointment scheduling, and AI/ML-driven health analytics.

---

## Architecture & Technology Stack

- **Frontend:** React.js, JavaScript, HTML5, CSS3, React Router, Chart.js
- **Backend:** Node.js, Express.js, REST APIs, JWT Authentication
- **Databases:** MySQL (Relational: Users, Patients, Doctors, Medications, Appointments, Audit Logs) & MongoDB / Mongoose (Document: Medical Records, Rehabilitation Plans, Recovery Logs, AI Analysis, Patient Notes)
- **AI/ML Engine:** TensorFlow.js (Recovery Pattern Classification with Explainable ML outputs)
- **NLP Module:** JavaScript-based Medical Note Categorization and Sentiment Scoring
- **Algorithm Module:** C++ Priority Scheduler for intelligent appointment triage

---

## Project Structure

```
Project/
├── backend/            # Node.js Express API server
├── frontend/           # React.js Single Page Application
└── cpp-module/         # C++ appointment prioritization engine
```

---

## Installation & Running

### 1. Backend Setup
```bash
cd backend
npm install
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm start
```

### 3. C++ Module Compilation
```bash
cd cpp-module
g++ scheduler.cpp -o scheduler
./scheduler
```

---

## License
Final Year B.Tech Project - All Rights Reserved.
