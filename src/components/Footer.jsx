import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">✦ Itinera</div>
            <p className="footer-desc">
              Crafting bespoke luxury travel experiences across India's most extraordinary destinations. 
              Every journey is a masterpiece, every moment unforgettable.
            </p>
          </div>

          <div>
            <div className="footer-heading">Destinations</div>
            <ul className="footer-links">
              <li><Link to="/packages">Rajasthan</Link></li>
              <li><Link to="/packages">Kerala</Link></li>
              <li><Link to="/packages">Kashmir</Link></li>
              <li><Link to="/packages">Ladakh</Link></li>
              <li><Link to="/packages">Goa</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Company</div>
            <ul className="footer-links">
              <li><Link to="/">About Us</Link></li>
              <li><Link to="/packages">Our Packages</Link></li>
              <li><Link to="/">Concierge</Link></li>
              <li><Link to="/">Testimonials</Link></li>
              <li><Link to="/">Careers</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Contact</div>
            <ul className="footer-links">
              <li><span style={{ color: 'var(--text-primary)' }}>Simonne Kulkarni</span></li>
              <li><a href="tel:+917619668120">+91 76196 68120</a></li>
              <li><span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>Bangalore, India</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Itinera. All rights reserved.</span>
          <span>Designed for the discerning traveller.</span>
        </div>
      </div>
    </footer>
  );
}
