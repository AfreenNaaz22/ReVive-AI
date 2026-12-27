import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function DoctorDashboard() {
  const { user, profile, logout } = useAuth();

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f7f6' }}>
      <aside style={{ width: '250px', backgroundColor: '#2c3e50', color: 'white', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ color: '#3498db', marginBottom: '30px' }}>ReVive AI (Doctor)</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e', cursor: 'pointer' }}>Dashboard</li>
            <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e', cursor: 'pointer' }}>My Patients</li>
            <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e', cursor: 'pointer' }}>Appointments & Triage</li>
            <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e', cursor: 'pointer' }}>Prescriptions</li>
            <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e', cursor: 'pointer' }}>AI Analytics</li>
          </ul>
        </div>
        <button onClick={logout} style={{ padding: '10px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
      </aside>

      <main style={{ flex: 1, padding: '40px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <div>
            <h1 style={{ margin: 0, color: '#2c3e50' }}>Doctor Management Portal</h1>
            <p style={{ margin: '5px 0 0', color: '#7f8c8d' }}>Dr. {profile ? `${profile.first_name} ${profile.last_name}` : user?.email} ({profile?.specialization || 'General'})</p>
          </div>
          <div style={{ backgroundColor: '#ebf5fb', padding: '10px 15px', borderRadius: '6px', color: '#3498db', fontWeight: 'bold' }}>
            Role: Doctor
          </div>
        </header>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 10px', color: '#34495e' }}>Assigned Patients</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2980b9', margin: 0 }}>12 Active</p>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 10px', color: '#34495e' }}>Today's Appointments</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#27ae60', margin: 0 }}>4 Scheduled</p>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 10px', color: '#34495e' }}>High Risk Alerts</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#e74c3c', margin: 0 }}>1 Patient</p>
          </div>
        </section>

        <div style={{ background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0, color: '#2c3e50' }}>C++ Priority Scheduling Module Status</h3>
          <p style={{ color: '#7f8c8d', fontSize: '14px', lineHeight: '1.5' }}>
            Appointments are intelligently triaged using our dedicated C++ high-performance algorithm module based on patient post-accident urgency score and waiting duration.
          </p>
        </div>
      </main>
    </div>
  );
}
