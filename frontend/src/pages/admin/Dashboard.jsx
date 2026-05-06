import { useEffect, useState } from 'react';
import { Link, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Users, Activity, Calendar, DollarSign, Shield, Settings, Database, TrendingUp, UserPlus, FileText, AlertCircle } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ patientsCount: 0, doctorsCount: 0, appointmentsCount: 0 });
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  let user = null;

  try {
    user = userStr ? JSON.parse(userStr) : null;
  } catch (e) {
    console.error("Failed to parse admin data", e);
  }

  useEffect(() => {
    if (!token || !user || user.role !== 'ADMIN') {
      navigate('/login');
      return;
    }

    const loadData = async () => {
      setLoading(true);
      try {
        await fetchStats();
      } catch (err) {
        console.error("Error loading admin stats", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [token, navigate]);

  const fetchStats = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!token || !user) return null;

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f8fafc' }}>
        <div style={{ textAlign: 'center' }}>
          <Shield size={48} className="animate-spin" color="#1e293b" />
          <p style={{ marginTop: '16px', color: '#64748b', fontWeight: '500' }}>Loading Admin Panel...</p>
        </div>
      </div>
    );
  }

  const chartData = [
    { name: 'Mon', appointments: 40, revenue: 2400 },
    { name: 'Tue', appointments: 30, revenue: 1398 },
    { name: 'Wed', appointments: 55, revenue: 9800 },
    { name: 'Thu', appointments: 45, revenue: 3908 },
    { name: 'Fri', appointments: 60, revenue: 4800 },
    { name: 'Sat', appointments: 25, revenue: 3800 },
    { name: 'Sun', appointments: 10, revenue: 4300 },
  ];

  const Overview = () => (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="glass-panel" style={{ padding: '30px', marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(135deg, #1e293b, #334155)', color: 'white', borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '2rem', border: '1px solid rgba(255,255,255,0.2)' }}>
            <Shield size={40} />
          </div>
          <div>
            <h2 style={{ fontSize: '2rem', margin: '0 0 5px 0' }}>Admin Command Center</h2>
            <p style={{ opacity: 0.8, margin: 0 }}>ESESS Hospital Management • v1.0.4</p>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <button className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>
            <Settings size={18} /> System Settings
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4" style={{ marginBottom: '32px' }}>
        {[
          { title: 'Total Patients', count: stats.patientsCount, icon: <Users size={24} />, color: '#0ea5e9', bg: '#e0f2fe' },
          { title: 'Medical Staff', count: stats.doctorsCount, icon: <Activity size={24} />, color: '#10b981', bg: '#d1fae5' },
          { title: 'Appointments', count: stats.appointmentsCount, icon: <Calendar size={24} />, color: '#8b5cf6', bg: '#ede9fe' },
          { title: 'Total Revenue', count: '$12,450', icon: <DollarSign size={24} />, color: '#f59e0b', bg: '#fef3c7' }
        ].map((stat, i) => (
          <div key={i} className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '16px', background: stat.bg, borderRadius: '12px', color: stat.color }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '4px', fontWeight: '600', textTransform: 'uppercase' }}>{stat.title}</p>
              <h3 style={{ fontSize: '1.6rem', color: '#1e293b' }}>{stat.count}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-2" style={{ gap: '24px', marginBottom: '32px' }}>
        <div className="glass-panel" style={{ padding: '24px', height: '400px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ margin: 0 }}>Patient Flow Analysis</h3>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Last 7 Days</span>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: 'rgba(12, 165, 165, 0.05)' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
              <Bar dataKey="appointments" fill="#0ca5a5" radius={[6, 6, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-panel" style={{ padding: '24px', height: '400px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ margin: 0 }}>Revenue Growth</h3>
            <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <TrendingUp size={14} color="#10b981" /> +12.5% vs Last Week
            </span>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} hide />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
              <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Recent Activity Section */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ marginBottom: '20px' }}>Critical System Alerts</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { msg: 'New doctor account pending verification', type: 'warning', time: '2 mins ago' },
            { msg: 'System backup completed successfully', type: 'success', time: '1 hour ago' },
            { msg: 'Failed login attempt detected from IP 192.168.1.1', type: 'danger', time: '3 hours ago' }
          ].map((alert, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: '12px', background: alert.type === 'warning' ? '#fffbeb' : (alert.type === 'danger' ? '#fef2f2' : '#f0fdf4'), border: '1px solid', borderColor: alert.type === 'warning' ? '#fef3c7' : (alert.type === 'danger' ? '#fee2e2' : '#dcfce3') }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <AlertCircle size={20} color={alert.type === 'warning' ? '#d97706' : (alert.type === 'danger' ? '#dc2626' : '#16a34a')} />
                <span style={{ fontSize: '0.95rem', fontWeight: '500', color: '#1e293b' }}>{alert.msg}</span>
              </div>
              <span style={{ fontSize: '0.85rem', color: '#64748b' }}>{alert.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const PlaceholderPage = ({ title, icon: Icon }) => (
    <div className="glass-panel animate-fade-in" style={{ padding: '40px', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <Icon size={64} color="#1e293b" style={{ opacity: 0.2, marginBottom: '24px' }} />
      <h2 style={{ marginBottom: '16px', color: '#1e293b' }}>{title}</h2>
      <p style={{ color: '#64748b', maxWidth: '400px' }}>The administrative {title.toLowerCase()} module is currently being configured for deployment.</p>
    </div>
  );

  const navItems = [
    { path: '/admin', icon: Activity, label: 'Control Center', exact: true },
    { path: '/admin/staff', icon: UserPlus, label: 'Staff Directory' },
    { path: '/admin/finance', icon: DollarSign, label: 'Finance & Bills' },
    { path: '/admin/database', icon: Database, label: 'Records Audit' }
  ];

  return (
    <div className="dashboard-layout">
      <div className="sidebar" style={{ padding: '32px 0', background: '#1e293b' }}>
        <div style={{ padding: '0 24px 24px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '24px' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1.5px' }}>ESESS Admin</p>
        </div>
        {navItems.map((item) => {
          const isActive = item.exact ? location.pathname === item.path : location.pathname.startsWith(item.path);
          return (
            <Link key={item.path} to={item.path} className={`sidebar-item ${isActive ? 'active' : ''}`} style={{ padding: '14px 24px', margin: '4px 12px', borderRadius: '8px', borderLeft: 'none', background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent', color: isActive ? 'white' : '#94a3b8' }}>
              <item.icon size={20} /> <span style={{ fontWeight: isActive ? '600' : '500' }}>{item.label}</span>
            </Link>
          );
        })}
      </div>
      <div className="main-content" style={{ background: '#f8fafc' }}>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/staff" element={<PlaceholderPage title="Staff Management" icon={UserPlus} />} />
          <Route path="/finance" element={<PlaceholderPage title="Financial Monitoring" icon={DollarSign} />} />
          <Route path="/database" element={<PlaceholderPage title="Database Explorer" icon={Database} />} />
        </Routes>
      </div>
    </div>
  );
};

export default AdminDashboard;
