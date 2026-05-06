import { useEffect, useState } from 'react';
import { Link, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Calendar, Users, Activity, FileText, Clock, CheckCircle, AlertCircle, Search, ExternalLink, Filter, PlusCircle } from 'lucide-react';

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  let user = null;

  try {
    user = userStr ? JSON.parse(userStr) : null;
  } catch (e) {
    console.error("Failed to parse doctor data", e);
  }

  useEffect(() => {
    if (!token || !user || user.role !== 'DOCTOR') {
      navigate('/login');
      return;
    }

    const loadData = async () => {
      setLoading(true);
      try {
        await fetchAppointments();
      } catch (err) {
        console.error("Error loading doctor data", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [token, navigate]);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/appointments', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!token || !user) return null;

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0fdfd' }}>
        <div style={{ textAlign: 'center' }}>
          <Activity size={48} className="animate-spin" color="var(--primary)" />
          <p style={{ marginTop: '16px', color: '#6b7280', fontWeight: '500' }}>Loading Doctor Portal...</p>
        </div>
      </div>
    );
  }

  const Overview = () => (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="glass-panel" style={{ padding: '30px', marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(135deg, #0f766e, #0d9488)', color: 'white', borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '2rem', border: '2px solid white' }}>
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 style={{ fontSize: '2rem', margin: '0 0 5px 0' }}>Dr. {user.name}</h2>
            <p style={{ opacity: 0.9, margin: 0 }}>Specialist Practitioner • ESESS Hospital</p>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="badge badge-success" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}>On Duty</div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4" style={{ marginBottom: '32px' }}>
        {[
          { title: 'Today\'s Patients', count: appointments.filter(a => a.status === 'PENDING').length, icon: <Users size={24} />, color: '#0ea5e9', bg: '#e0f2fe' },
          { title: 'Completed', count: appointments.filter(a => a.status === 'COMPLETED').length, icon: <CheckCircle size={24} />, color: '#10b981', bg: '#d1fae5' },
          { title: 'Pending Reports', count: 0, icon: <FileText size={24} />, color: '#f59e0b', bg: '#fef3c7' },
          { title: 'Emergency', count: 0, icon: <AlertCircle size={24} />, color: '#ef4444', bg: '#fee2e2' }
        ].map((stat, i) => (
          <div key={i} className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '16px', background: stat.bg, borderRadius: '12px', color: stat.color }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '4px', fontWeight: '500' }}>{stat.title}</p>
              <h3 style={{ fontSize: '1.5rem' }}>{stat.count}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>Upcoming Appointments</h3>
          <Link to="/doctor/appointments" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '600', fontSize: '0.9rem' }}>View Full Schedule</Link>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>UPIN</th>
                <th>Date & Time</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(app => (
                <tr key={app.id}>
                  <td style={{ fontWeight: '600' }}>{app.patient.name}</td>
                  <td style={{ fontFamily: 'monospace', color: '#6b7280' }}>{app.patient.upin}</td>
                  <td>{app.date} • {app.time}</td>
                  <td>{app.notes || 'General Checkup'}</td>
                  <td><span className={`badge ${app.status === 'PENDING' ? 'badge-warning' : 'badge-success'}`}>{app.status}</span></td>
                  <td>
                    <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Process</button>
                  </td>
                </tr>
              ))}
              {appointments.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>No appointments found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const PlaceholderPage = ({ title, icon: Icon }) => (
    <div className="glass-panel animate-fade-in" style={{ padding: '40px', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <Icon size={64} color="var(--primary)" style={{ opacity: 0.5, marginBottom: '24px' }} />
      <h2 style={{ marginBottom: '16px', color: '#1f2937' }}>{title}</h2>
      <p style={{ color: '#6b7280', maxWidth: '400px' }}>This section is currently under development for medical staff. Enhanced tools for {title.toLowerCase()} will be available here.</p>
    </div>
  );

  const navItems = [
    { path: '/doctor', icon: Activity, label: 'Overview', exact: true },
    { path: '/doctor/appointments', icon: Calendar, label: 'Schedule' },
    { path: '/doctor/patients', icon: Users, label: 'My Patients' },
    { path: '/doctor/prescriptions', icon: FileText, label: 'Prescriptions' }
  ];

  return (
    <div className="dashboard-layout">
      <div className="sidebar" style={{ padding: '32px 0' }}>
        <div style={{ padding: '0 24px 24px 24px', borderBottom: '1px solid #e5e7eb', marginBottom: '24px' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '1px' }}>Doctor Portal</p>
        </div>
        {navItems.map((item) => {
          const isActive = item.exact ? location.pathname === item.path : location.pathname.startsWith(item.path);
          return (
            <Link key={item.path} to={item.path} className={`sidebar-item ${isActive ? 'active' : ''}`} style={{ padding: '14px 24px', margin: '4px 12px', borderRadius: '8px', borderLeft: 'none', background: isActive ? '#f0fdf4' : 'transparent', color: isActive ? '#166534' : '#4b5563' }}>
              <item.icon size={20} /> <span style={{ fontWeight: isActive ? '600' : '500' }}>{item.label}</span>
            </Link>
          );
        })}
      </div>
      <div className="main-content" style={{ background: '#f9fafb' }}>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/appointments" element={<PlaceholderPage title="Manage Schedule" icon={Calendar} />} />
          <Route path="/patients" element={<PlaceholderPage title="Patient Database" icon={Users} />} />
          <Route path="/prescriptions" element={<PlaceholderPage title="Prescription Management" icon={FileText} />} />
        </Routes>
      </div>
    </div>
  );
};

export default DoctorDashboard;
