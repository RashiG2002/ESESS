import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    name: '', email: '', password: '', role: 'PATIENT', upin: '', specialization: '' 
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Generate UPIN if patient
    const submitData = { ...formData };
    if (submitData.role === 'PATIENT' && !submitData.upin) {
      submitData.upin = 'NH' + Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
    }

    try {
      await axios.post('http://localhost:5000/api/auth/register', submitData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="glass-panel auth-box animate-fade-in" style={{ maxWidth: '600px' }}>
        <h1>Create an Account</h1>
        {error && <div style={{ color: 'var(--danger)', marginBottom: '16px', background: '#fee2e2', padding: '10px', borderRadius: '8px' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2" style={{ gap: '16px', marginBottom: '16px' }}>
            <div className="input-group">
              <label>Full Name</label>
              <input 
                type="text" required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="input-group">
              <label>Email Address</label>
              <input 
                type="email" required 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2" style={{ gap: '16px', marginBottom: '16px' }}>
            <div className="input-group">
              <label>Password</label>
              <input 
                type="password" required 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
            <div className="input-group">
              <label>Role</label>
              <select 
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
              >
                <option value="PATIENT">Patient</option>
                <option value="DOCTOR">Doctor</option>
                <option value="STAFF">Staff</option>
              </select>
            </div>
          </div>

          {formData.role === 'DOCTOR' && (
            <div className="input-group" style={{ marginBottom: '16px' }}>
              <label>Specialization</label>
              <input 
                type="text" required 
                value={formData.specialization}
                onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                placeholder="e.g. Cardiologist"
              />
            </div>
          )}
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', marginTop: '16px' }} disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        
        <div style={{ marginTop: '24px', color: '#6b7280' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '500' }}>Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
