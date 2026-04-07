import { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Login() {
  const [activeTab, setActiveTab] = useState('user'); // 'user' or 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
    <main className="booking-page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="container" style={{ maxWidth: '480px' }}>
        <div className="booking-card animate-fade-in-up">
          <div className="section-header" style={{ marginBottom: '24px', textAlign: 'center' }}>
            <h2 className="section-title">Sign In</h2>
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
                <div className="form-group" style={{ marginBottom: '24px' }}>
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input 
                    type="email" id="email" className="form-input" 
                    value={email} onChange={e => setEmail(e.target.value)} 
                    required placeholder="you@traveler.com"
                  />
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                    *No password required for mock traveler login. Just enter your email to see your dashboard.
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
