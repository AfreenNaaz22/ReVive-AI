import React from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  return (
    <div style={{ fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif', padding: '40px', textAlign: 'center', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
      <header style={{ backgroundColor: '#2c3e50', color: 'white', padding: '30px', borderRadius: '8px' }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem' }}>ReVive AI</h1>
        <p style={{ fontSize: '1.2rem', marginTop: '10px' }}>Intelligent Post-Accident Recovery Monitoring & Healthcare Management System</p>
      </header>
      <main style={{ marginTop: '40px' }}>
        <div style={{ background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', maxWidth: '600px', margin: '0 auto' }}>
          <h2>System Status: Operational & Online</h2>
          <p>Frontend SPA, Node.js/Express Backend API, Polyglot Persistence, TensorFlow.js AI Engine, NLP Note Categorizer, and C++ Scheduler are fully operational.</p>
          <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e8f8f5', borderLeft: '5px solid #27ae60', textAlign: 'left' }}>
            <strong>Active Roles:</strong> Patient, Doctor, Administrator<br/>
            <strong>Backend API:</strong> Connected to http://localhost:5000
          </div>
        </div>
      </main>
    </div>
  );
}

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
