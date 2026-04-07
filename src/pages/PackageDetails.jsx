import { useParams, Link } from 'react-router-dom';
import packages from '../data/packages';

export default function PackageDetails() {
  const { id } = useParams();
  const pkg = packages.find(p => p.id === Number(id));

  if (!pkg) {
    return (
      <main className="section" style={{ paddingTop: 'calc(var(--nav-height) + 80px)', minHeight: '80vh' }}>
        <div className="container empty-state">
          <h3>Package Not Found</h3>
          <p>The requested package could not be found.</p>
          <Link to="/packages" className="btn btn-primary">Browse Packages</Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      {/* Hero Banner */}
      <section className="detail-hero" id="detail-hero">
        <img src={pkg.image} alt={pkg.title} />
        <div className="detail-hero-overlay">
          <div className="detail-hero-content animate-fade-in-up">
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/packages">Packages</Link>
              <span>/</span>
              <span style={{ color: 'var(--text-secondary)' }}>{pkg.destination}</span>
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>
              {pkg.region} · {pkg.duration}
            </div>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '8px' }}>{pkg.title}</h1>
            <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>{pkg.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="detail-content">
        {/* Main Column */}
        <div>
          {/* Description */}
          <section className="animate-fade-in-up">
            <h3 style={{ marginBottom: '16px' }}>Overview</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.9', fontSize: '0.95rem' }}>{pkg.description}</p>
          </section>

          {/* Highlights */}
          <section style={{ marginTop: '48px' }} className="animate-fade-in-up delay-1">
            <h3 style={{ marginBottom: '20px' }}>Highlights</h3>
            <ul className="highlights-list">
              {pkg.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </section>

          {/* Itinerary Timeline */}
          <section className="itinerary-section animate-fade-in-up delay-2" id="itinerary-section">
            <h3 style={{ marginBottom: '32px' }}>Day-by-Day Itinerary</h3>
            <div className="timeline">
              {pkg.itinerary.map((day, i) => (
                <div
                  className="timeline-item"
                  key={i}
                  style={{ animationDelay: `${0.15 * i}s` }}
                  id={`day-${day.day}`}
                >
                  <div className="timeline-dot">
                    <div className="timeline-dot-inner" />
                  </div>
                  <div className="timeline-day">Day {day.day}</div>
                  <h4 className="timeline-title">{day.title}</h4>
                  <p className="timeline-desc">{day.description}</p>
                  <div className="timeline-details">
                    <div className="timeline-detail-tag">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
                      </svg>
                      {day.accommodation}
                    </div>
                    <div className="timeline-detail-tag">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
                      </svg>
                      {day.transport}
                    </div>
                    <div className="timeline-detail-tag">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>
                      </svg>
                      {day.meals}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Included / Excluded */}
          <section className="animate-fade-in-up" style={{ marginTop: '48px' }}>
            <h3 style={{ marginBottom: '24px' }}>What's Included</h3>
            <div className="include-exclude">
              <div>
                <h5 style={{ color: 'var(--status-confirmed)', fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '16px' }}>Included</h5>
                <ul className="include-list">
                  {pkg.included.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>
              <div>
                <h5 style={{ color: 'var(--status-cancelled)', fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '16px' }}>Not Included</h5>
                <ul className="exclude-list">
                  {pkg.excluded.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="booking-sidebar">
          <div className="booking-card animate-fade-in-up" id="booking-sidebar-card">
            <div className="booking-card-price">
              ₹{pkg.price.toLocaleString('en-IN')} <small>/ person</small>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span style={{ fontSize: '0.9rem', color: 'var(--gold-light)', fontWeight: '600' }}>{pkg.rating}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>({pkg.reviews} reviews)</span>
            </div>

            <div className="booking-card-divider" />

            <div className="booking-card-info">
              <div className="booking-card-info-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
                </svg>
                {pkg.duration}
              </div>
              <div className="booking-card-info-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                </svg>
                {pkg.groupSize}
              </div>
              <div className="booking-card-info-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
                {pkg.accommodation}
              </div>
              <div className="booking-card-info-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                Best: {pkg.bestSeason}
              </div>
              <div className="booking-card-info-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
                {pkg.difficulty}
              </div>
            </div>

            <Link to={`/booking/${pkg.id}`} className="btn btn-primary" id="book-now-btn">
              Book Now
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>

            <Link to="/packages" className="btn btn-secondary" style={{ marginBottom: 0 }}>
              View All Packages
            </Link>

            <p className="booking-card-note" style={{ marginTop: '16px' }}>
              Free cancellation up to 14 days before departure
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
