import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function PatientDashboard() {
  const { user, profile, logout } = useAuth();

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f7f6' }}>
      <aside style={{ width: '250px', backgroundColor: '#2c3e50', color: 'white', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ color: '#1abc9c', marginBottom: '30px' }}>ReVive AI</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e', cursor: 'pointer' }}>Dashboard</li>
            <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e', cursor: 'pointer' }}>Medical Records</li>
            <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e', cursor: 'pointer' }}>Medications</li>
            <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e', cursor: 'pointer' }}>Appointments</li>
            <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e', cursor: 'pointer' }}>Rehabilitation Tracking</li>
            <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e', cursor: 'pointer' }}>AI Analytics</li>
          </ul>
        </div>
        <button onClick={logout} style={{ padding: '10px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
      </aside>

      <main style={{ flex: 1, padding: '40px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <div>
            <h1 style={{ margin: 0, color: '#2c3e50' }}>Patient Recovery Dashboard</h1>
            <p style={{ margin: '5px 0 0', color: '#7f8c8d' }}>Welcome back, {profile ? `${profile.first_name} ${profile.last_name}` : user?.email}</p>
          </div>
          <div style={{ backgroundColor: '#e8f8f5', padding: '10px 15px', borderRadius: '6px', color: '#27ae60', fontWeight: 'bold' }}>
            Role: Patient
          </div>
        </header>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 10px', color: '#34495e' }}>Recovery Progress</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#27ae60', margin: 0 }}>85% <span style={{ fontSize: '14px', color: '#7f8c8d' }}>(Low Risk)</span></p>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 10px', color: '#34495e' }}>Active Medications</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3498db', margin: 0 }}>3 Prescribed</p>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 10px', color: '#34495e' }}>Next Appointment</h3>
            <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#e67e22', margin: 0 }}>Dr. Smith (Tomorrow)</p>
          </div>
        </section>

        <div style={{ background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0, color: '#2c3e50' }}>AI Decision-Support Notice</h3>
          <p style={{ color: '#7f8c8d', fontSize: '14px', lineHeight: '1.5' }}>
            All recovery recommendations, pain scores, and classification analytics provided by ReVive AI are for decision-support and monitoring purposes only. They do not constitute a formal medical diagnosis or clinical prescription. Please consult your attending physician for medical advice.
          </p>
        </div>
      </main>
    </div>
  );
}
