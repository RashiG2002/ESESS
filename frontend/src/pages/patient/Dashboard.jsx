import { useEffect, useState } from 'react';
import { Link, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Calendar, User, FileText, Activity, CreditCard, Clock, CheckCircle, PlusCircle, AlertCircle, Phone, MapPin, Download, ExternalLink, Filter, Search } from 'lucide-react';

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [bills, setBills] = useState([]);
  const [labTests, setLabTests] = useState([]);
  const [newAppointment, setNewAppointment] = useState({ doctorId: '', date: '', time: '', notes: '' });
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  let user = null;
  
  try {
    user = userStr ? JSON.parse(userStr) : null;
  } catch (e) {
    console.error("Failed to parse user data", e);
  }

  useEffect(() => {
    if (!token || !user) {
      navigate('/login');
      return;
    }
    
    const loadData = async () => {
      setLoading(true);
      try {
        await Promise.all([
          fetchAppointments(),
          fetchDoctors(),
          fetchBills(),
          fetchLabTests()
        ]);
      } catch (err) {
        console.error("Error loading dashboard data", err);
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

  const fetchDoctors = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/doctors', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDoctors(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchBills = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/billing', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBills(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchLabTests = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/lab-tests', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLabTests(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const bookAppointment = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/appointments', newAppointment, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchAppointments();
      setNewAppointment({ doctorId: '', date: '', time: '', notes: '' });
      alert('Appointment booked successfully!');
    } catch (err) {
      alert('Failed to book appointment');
    }
  };

  if (!token || !user) return null;

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0fdfd' }}>
        <div style={{ textAlign: 'center' }}>
          <Activity size={48} className="animate-spin" color="var(--primary)" />
          <p style={{ marginTop: '16px', color: '#6b7280', fontWeight: '500' }}>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const Overview = () => (
    <div className="animate-fade-in">
      {/* Profile Header */}
      <div className="glass-panel" style={{ padding: '30px', marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(135deg, #0ca5a5, #097d7d)', color: 'white', borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '2rem', border: '2px solid white' }}>
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 style={{ fontSize: '2rem', margin: '0 0 5px 0' }}>Welcome back, {user.name}</h2>
            <p style={{ opacity: 0.9, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><User size={16}/> UPIN: {user.upin || 'N/A'}</p>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ margin: '0 0 8px 0', opacity: 0.9, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}><Phone size={16}/> +94 77 000 0000</p>
          <p style={{ margin: 0, opacity: 0.9, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}><MapPin size={16}/> Colombo, Sri Lanka</p>
        </div>
      </div>
      
      {/* Quick Stats */}
      <div className="grid grid-cols-4" style={{ marginBottom: '32px' }}>
        {[
          { title: 'Upcoming', count: appointments.filter(a => a.status === 'PENDING').length, icon: <Clock size={24} />, color: '#0ea5e9', bg: '#e0f2fe' },
          { title: 'Completed', count: appointments.filter(a => a.status === 'COMPLETED').length, icon: <CheckCircle size={24} />, color: '#10b981', bg: '#d1fae5' },
          { title: 'Lab Reports', count: labTests.length, icon: <Activity size={24} />, color: '#8b5cf6', bg: '#ede9fe' },
          { title: 'Due Bills', count: `$${bills.filter(b => b.status === 'PENDING').reduce((acc, b) => acc + b.amount, 0).toFixed(2)}`, icon: <CreditCard size={24} />, color: '#f59e0b', bg: '#fef3c7' }
        ].map((stat, i) => (
          <div key={i} className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', transition: 'transform 0.3s ease' }}>
            <div style={{ padding: '16px', background: stat.bg, borderRadius: '12px', color: stat.color }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '4px', fontWeight: '500' }}>{stat.title}</p>
              <h3 style={{ fontSize: '1.5rem', color: '#1f2937' }}>{stat.count}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2" style={{ gap: '24px' }}>
        {/* Book Appointment Section */}
        <div className="glass-panel" style={{ padding: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <PlusCircle size={24} color="var(--primary)" />
            <h3 style={{ margin: 0 }}>Book New Appointment</h3>
          </div>
          <form onSubmit={bookAppointment}>
            <div className="input-group" style={{ marginBottom: '20px' }}>
              <label>Select Doctor & Specialization</label>
              <select required value={newAppointment.doctorId} onChange={e => setNewAppointment({...newAppointment, doctorId: e.target.value})} style={{ padding: '14px', borderRadius: '10px' }}>
                <option value="">-- Choose a Specialist --</option>
                {doctors.map(d => (
                  <option key={d.id} value={d.user.id}>Dr. {d.user.name} ({d.specialization})</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2" style={{ gap: '20px', marginBottom: '20px' }}>
              <div className="input-group">
                <label>Preferred Date</label>
                <input type="date" required value={newAppointment.date} onChange={e => setNewAppointment({...newAppointment, date: e.target.value})} style={{ padding: '14px', borderRadius: '10px' }} />
              </div>
              <div className="input-group">
                <label>Preferred Time</label>
                <input type="time" required value={newAppointment.time} onChange={e => setNewAppointment({...newAppointment, time: e.target.value})} style={{ padding: '14px', borderRadius: '10px' }} />
              </div>
            </div>
            <div className="input-group" style={{ marginBottom: '24px' }}>
              <label>Reason for Visit (Notes)</label>
              <textarea value={newAppointment.notes} onChange={e => setNewAppointment({...newAppointment, notes: e.target.value})} placeholder="Describe your symptoms briefly..." style={{ padding: '14px', borderRadius: '10px', minHeight: '80px', resize: 'vertical' }}></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px', fontSize: '1.1rem', borderRadius: '10px' }}>Confirm Booking</button>
          </form>
        </div>

        {/* Recent Appointments Section */}
        <div className="glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Calendar size={24} color="var(--primary)" />
              <h3 style={{ margin: 0 }}>Recent Appointments</h3>
            </div>
            <Link to="/patient/appointments" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '600' }}>View All</Link>
          </div>
          
          {appointments.length === 0 ? (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: '#9ca3af' }}>
              <AlertCircle size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
              <p>No recent appointments found.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto', flex: 1 }}>
              {appointments.slice(0, 4).map(app => (
                <div key={app.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'white', borderRadius: '12px', border: '1px solid #f3f4f6', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', transition: 'all 0.2s ease' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#e0f2fe', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#0284c7', fontWeight: 'bold' }}>
                      {app.doctor.name.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', color: '#1f2937', marginBottom: '4px' }}>Dr. {app.doctor.name}</div>
                      <div style={{ fontSize: '0.85rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={12}/> {app.date} • <Clock size={12}/> {app.time}</div>
                    </div>
                  </div>
                  <span className={`badge ${app.status === 'PENDING' ? 'badge-warning' : (app.status === 'COMPLETED' ? 'badge-success' : 'badge-primary')}`} style={{ padding: '6px 12px' }}>{app.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const AppointmentsPage = () => (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>My Appointments</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-secondary" style={{ padding: '8px 16px' }}><Filter size={18} /> Filter</button>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '0' }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Specialization</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Notes</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(app => (
                <tr key={app.id}>
                  <td style={{ fontWeight: '500' }}>Dr. {app.doctor.name}</td>
                  <td>{doctors.find(d => d.user.id === app.doctorId)?.specialization || 'General'}</td>
                  <td>{app.date} at {app.time}</td>
                  <td><span className={`badge ${app.status === 'PENDING' ? 'badge-warning' : (app.status === 'COMPLETED' ? 'badge-success' : 'badge-primary')}`}>{app.status}</span></td>
                  <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{app.notes || '-'}</td>
                  <td>
                    <button className="btn btn-secondary" style={{ padding: '4px 8px' }} title="View Details"><ExternalLink size={16} /></button>
                  </td>
                </tr>
              ))}
              {appointments.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>No appointments scheduled.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const RecordsPage = () => (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Medical Records & Lab Reports</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
            <input type="text" placeholder="Search records..." style={{ padding: '8px 12px 8px 36px', borderRadius: '8px', border: '1px solid #e5e7eb' }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1" style={{ gap: '20px' }}>
        {labTests.map(test => (
          <div key={test.id} className="glass-card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ padding: '12px', background: '#ede9fe', borderRadius: '10px', color: '#8b5cf6' }}>
                <FileText size={24} />
              </div>
              <div>
                <h4 style={{ margin: '0 0 4px 0' }}>{test.testName}</h4>
                <p style={{ margin: 0, fontSize: '0.85rem', color: '#6b7280' }}>Date: {new Date(test.date).toLocaleDateString()} • Status: <span style={{ color: test.status === 'COMPLETED' ? 'var(--success)' : 'var(--warning)', fontWeight: '600' }}>{test.status}</span></p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              {test.status === 'COMPLETED' && <button className="btn btn-primary" style={{ padding: '8px 16px' }}><Download size={18} /> Download Report</button>}
              <button className="btn btn-secondary" style={{ padding: '8px 16px' }}>View Details</button>
            </div>
          </div>
        ))}
        {labTests.length === 0 && (
          <div className="glass-panel" style={{ padding: '60px', textAlign: 'center', color: '#9ca3af' }}>
            <Activity size={48} style={{ opacity: 0.3, marginBottom: '16px' }} />
            <p>No medical records or lab reports found for your profile.</p>
          </div>
        )}
      </div>
    </div>
  );

  const BillingPage = () => (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Billing & Payments</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-primary" style={{ padding: '8px 16px' }}><PlusCircle size={18} /> Make a Payment</button>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '0' }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bills.map(bill => (
                <tr key={bill.id}>
                  <td style={{ fontWeight: '500' }}>#INV-{bill.id.toString().padStart(4, '0')}</td>
                  <td>{bill.type}</td>
                  <td style={{ fontWeight: '600' }}>${bill.amount.toFixed(2)}</td>
                  <td>{new Date(bill.date).toLocaleDateString()}</td>
                  <td><span className={`badge ${bill.status === 'PENDING' ? 'badge-warning' : 'badge-success'}`}>{bill.status}</span></td>
                  <td>
                    <button className="btn btn-secondary" style={{ padding: '4px 8px' }} title="Download Invoice"><Download size={16} /></button>
                  </td>
                </tr>
              ))}
              {bills.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>No billing history found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const navItems = [
    { path: '/patient', icon: User, label: 'Overview', exact: true },
    { path: '/patient/appointments', icon: Calendar, label: 'Appointments' },
    { path: '/patient/records', icon: FileText, label: 'Medical Records' },
    { path: '/patient/billing', icon: CreditCard, label: 'Billing & Payments' }
  ];

  return (
    <div className="dashboard-layout">
      <div className="sidebar" style={{ padding: '32px 0' }}>
        <div style={{ padding: '0 24px 24px 24px', borderBottom: '1px solid #e5e7eb', marginBottom: '24px' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '1px' }}>Patient Menu</p>
        </div>
        {navItems.map((item) => {
          const isActive = item.exact ? location.pathname === item.path : location.pathname.startsWith(item.path);
          return (
            <Link key={item.path} to={item.path} className={`sidebar-item ${isActive ? 'active' : ''}`} style={{ padding: '14px 24px', margin: '4px 12px', borderRadius: '8px', borderLeft: 'none', background: isActive ? 'var(--bg-color)' : 'transparent', color: isActive ? 'var(--primary-dark)' : '#4b5563' }}>
              <item.icon size={20} /> <span style={{ fontWeight: isActive ? '600' : '500' }}>{item.label}</span>
            </Link>
          );
        })}
      </div>
      <div className="main-content" style={{ background: '#f9fafb' }}>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/records" element={<RecordsPage />} />
          <Route path="/billing" element={<BillingPage />} />
        </Routes>
      </div>
    </div>
  );
};

export default PatientDashboard;
