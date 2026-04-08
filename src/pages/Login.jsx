import { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Login() {
  const [activeTab, setActiveTab] = useState('user'); // 'user' or 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [primaryKey, setPrimaryKey] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const loggedUser = login(email, password);
    
    if (loggedUser.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <main className="booking-page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '120px', paddingBottom: '60px', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '480px' }}>
        <div className="booking-card animate-fade-in-up">
          <div className="section-header" style={{ marginBottom: '24px', textAlign: 'center' }}>
            <h2 className="section-title">Sign In / Register</h2>
            <p className="section-desc" style={{ fontSize: '0.9rem' }}>Access your Itinera portal</p>
          </div>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', background: 'var(--bg-primary)', padding: '6px', borderRadius: 'var(--radius-sm)' }}>
            <button 
              type="button"
              className="btn" 
              onClick={() => { setActiveTab('user'); setEmail(''); setPassword(''); }}
              style={{ flex: 1, padding: '10px', background: activeTab === 'user' ? 'var(--bg-secondary)' : 'transparent', color: activeTab === 'user' ? 'var(--text-primary)' : 'var(--text-muted)' }}
            >
              Traveller Login
            </button>
            <button 
              type="button"
              className="btn" 
              onClick={() => { setActiveTab('admin'); setEmail('admin@itinera.in'); setPassword('admin123'); }}
              style={{ flex: 1, padding: '10px', background: activeTab === 'admin' ? 'var(--bg-secondary)' : 'transparent', color: activeTab === 'admin' ? 'var(--text-primary)' : 'var(--text-muted)' }}
            >
              Admin Portal
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {activeTab === 'user' ? (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="firstName">First Name</label>
                    <input 
                      type="text" id="firstName" className="form-input" 
                      value={firstName} onChange={e => setFirstName(e.target.value)} 
                      required pattern="[A-Za-z]+" title="First name can only contain letters" placeholder="First Name"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="lastName">Last Name</label>
                    <input 
                      type="text" id="lastName" className="form-input" 
                      value={lastName} onChange={e => setLastName(e.target.value)} 
                      required pattern="[A-Za-z]+" title="Last name can only contain letters" placeholder="Last Name"
                    />
                  </div>
                </div>
                
                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label className="form-label" htmlFor="phone">Phone Number</label>
                  <input 
                    type="tel" id="phone" className="form-input" 
                    value={phone} onChange={e => setPhone(e.target.value)} 
                    required pattern="\d+" title="Phone number must contain only digits" placeholder="1234567890"
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label className="form-label" htmlFor="primaryKey">ID Proof Number (Primary Key)</label>
                  <input 
                    type="text" id="primaryKey" className="form-input" 
                    value={primaryKey} onChange={e => setPrimaryKey(e.target.value)} 
                    required placeholder="e.g. Aadhar / Passport"
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '24px' }}>
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input 
                    type="email" id="email" className="form-input" 
                    value={email} onChange={e => setEmail(e.target.value)} 
                    required placeholder="you@traveler.com"
                  />
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                    *No password required for mock traveler login.
                  </p>
                </div>
              </>

            ) : (
              <>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Admin Email</label>
                  <input 
                    type="email" id="email" className="form-input" 
                    value={email} onChange={e => setEmail(e.target.value)} 
                    required placeholder="admin@itinera.in"
                  />
                </div>
                
                <div className="form-group" style={{ marginBottom: '24px' }}>
                  <label className="form-label" htmlFor="password">Administrator Password</label>
                  <input 
                    type="password" id="password" className="form-input" 
                    value={password} onChange={e => setPassword(e.target.value)} 
                    required placeholder="••••••••"
                  />
                </div>
              </>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Secure Login →
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
