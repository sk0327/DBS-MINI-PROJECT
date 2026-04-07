import { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="main-nav">
        <div className="navbar-inner">
          <Link to="/" className="navbar-brand">
            <span className="logo-accent">✦</span>
            Itinera
          </Link>

          <ul className="navbar-links">
            <li><Link to="/" className={isActive('/')}>Home</Link></li>
            <li><Link to="/packages" className={isActive('/packages')}>Packages</Link></li>
            {user ? (
              <>
                <li><Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link></li>
                {user.role === 'admin' && (
                  <li><Link to="/admin" className={isActive('/admin')}>Admin</Link></li>
                )}
                <li><button onClick={logout} className="btn-secondary" style={{ padding: '6px 16px', fontSize: '0.75rem', borderRadius: '4px', border: '1px solid var(--gold)', color: 'var(--gold)', letterSpacing: '0.05em' }}>Logout</button></li>
              </>
            ) : (
              <li><Link to="/login" className={`btn-primary ${isActive('/login')}`} style={{ padding: '6px 16px', fontSize: '0.75rem', borderRadius: '4px', letterSpacing: '0.05em', color: '#0a0a0f' }}>Login</Link></li>
            )}
          </ul>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            <span style={mobileOpen ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}} />
            <span style={mobileOpen ? { opacity: 0 } : {}} />
            <span style={mobileOpen ? { transform: 'rotate(-45deg) translate(5px, -5px)' } : {}} />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-menu">
          <Link to="/" className={isActive('/')}>Home</Link>
          <Link to="/packages" className={isActive('/packages')}>Packages</Link>
          {user ? (
            <>
              <Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link>
              {user.role === 'admin' && <Link to="/admin" className={isActive('/admin')}>Admin</Link>}
              <button onClick={logout} style={{ textAlign: 'left', background: 'none', border: 'none', color: 'var(--status-cancelled)' }}>Logout</button>
            </>
          ) : (
            <Link to="/login" className={isActive('/login')}>Login</Link>
          )}
        </div>
      )}
    </>
  );
}
