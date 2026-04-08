import { Link } from 'react-router-dom';
import packages from '../data/packages';

const featured = packages.slice(0, 8);

const stats = [
  { number: '28', label: 'Indian States' },
];

export default function Landing() {
  return (
    <main>
      {/* Hero */}
      <section className="hero" id="hero-section">
        <div className="hero-bg">
          <img src="/images/hero.png" alt="Taj Mahal at sunrise" />
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-label animate-fade-in-up">
            Luxury India Travel
          </div>
          <h1 className="hero-title animate-fade-in-up delay-1">
            Craft Your Perfect<br /><em>Journey</em>
          </h1>
          <p className="hero-subtitle animate-fade-in-up delay-2">
            Discover India's timeless beauty through handcrafted itineraries, 
            heritage palaces, and experiences that transcend the ordinary.
          </p>
          <div className="hero-cta-group animate-fade-in-up delay-3">
            <Link to="/packages" className="btn btn-primary btn-lg">
              Explore Packages
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <Link to="/dashboard" className="btn btn-secondary btn-lg">
              My Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="section" id="destinations-section">
        <div className="container">
          <div className="section-header animate-fade-in-up">
            <span className="section-label">Featured Destinations</span>
            <h2 className="section-title">India's Most <em className="text-gold">Exquisite</em> Escapes</h2>
            <p className="section-desc">
              From the snow-capped Himalayas to the tropical backwaters of Kerala, explore 
              curated journeys through India's most captivating landscapes.
            </p>
            <div className="section-divider" />
          </div>

          <div className="destinations-grid">
            {featured.map((pkg, i) => (
              <Link
                to={`/packages/${pkg.id}`}
                key={pkg.id}
                className={`destination-card animate-fade-in-up delay-${i + 1}`}
                id={`destination-card-${pkg.id}`}
              >
                <img src={pkg.image} alt={pkg.title} loading="lazy" />
                <div className="destination-card-content">
                  <div className="destination-card-region">{pkg.region}</div>
                  <h3 className="destination-card-title">{pkg.title}</h3>
                  <div className="destination-card-price">
                    From <span>₹{pkg.price.toLocaleString('en-IN')}</span> / person
                  </div>
                  <div className="destination-card-cta">
                    Discover More
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Stats */}
          <div className="stats-bar animate-fade-in-up">
            {stats.map((s, i) => (
              <div className="stat-item" key={i}>
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Meaningful Message about Indian Tourism */}
          <div className="animate-fade-in-up delay-4" style={{ marginTop: '48px', padding: '40px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', textAlign: 'center', border: '1px solid var(--border)' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--gold)', fontSize: '1.5rem', marginBottom: '16px' }}>
              The Soul of Incredible India
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto', fontStyle: 'italic' }}>
              "India is not just a destination; it is a vivid tapestry of art, history, and unparalleled cultural depth. From the timeless carvings of its ancient temples to the vibrant hues of its traditional crafts, every corner of this land tells a story of civilization, spirituality, and boundless human warmth."
            </p>
          </div>
        </div>
      </section>

      {/* Why Itinera */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }} id="why-section">
        <div className="container">
          <div className="section-header animate-fade-in-up">
            <span className="section-label">The Itinera Promise</span>
            <h2 className="section-title">Why Travel <em className="text-gold">With Us</em></h2>
            <div className="section-divider" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
            {[
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ),
                title: 'Handcrafted Itineraries',
                desc: 'Every journey is meticulously designed by our travel architects who have explored every corner of India.',
              },
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
                ),
                title: 'Heritage Stays',
                desc: 'Sleep in restored palaces, luxury houseboats, and boutique properties that embody India\'s cultural soul.',
              },
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                ),
                title: 'Private Experiences',
                desc: 'From private museum tours to exclusive sunset dinners at historic forts — moments reserved only for you.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-fade-in-up delay-${i + 1}`}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '40px 32px',
                  transition: 'all 0.4s var(--ease-out)',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--border-hover)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ marginBottom: '20px' }}>{item.icon}</div>
                <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: '12px', fontSize: '1.2rem' }}>{item.title}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.8' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="section" id="reviews-section">
        <div className="container">
          <div className="section-header animate-fade-in-up">
            <span className="section-label">Testimonials</span>
            <h2 className="section-title">Words from our <em className="text-gold">Travellers</em></h2>
            <div className="section-divider" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {[
              {
                name: "Simonne Kulkarni",
                location: "Mumbai",
                pkg: "Enchanting Kashmir Valley",
                text: "The houseboat stay on Dal Lake was nothing short of magical. Itinera's attention to detail, from the private shikara rides to the authentic Wazwan feast, made our honeymoon unforgettable.",
                rating: 5
              },
              {
                name: "Nikhil Khurana",
                location: "London",
                pkg: "Royal Rajasthan Heritage",
                text: "We wanted a royal experience and Itinera delivered beyond expectations. Staying at the Rambagh Palace and the private dinner in the Thar desert were highlights we will cherish forever.",
                rating: 5
              },
              {
                name: "Nirmith Sai M",
                location: "Delhi",
                pkg: "Kerala — God's Own Country",
                text: "A truly rejuvenating experience. The backwaters cruise was so peaceful, and the team ensured everything ran flawlessly. Five-star service from start to finish.",
                rating: 5
              }
            ].map((review, i) => (
              <div 
                key={i} 
                className={`animate-fade-in-up delay-${i + 1}`}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <div style={{ display: 'flex', gap: '4px' }}>
                  {[...Array(review.rating)].map((_, idx) => (
                    <svg key={idx} width="16" height="16" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)', lineHeight: '1.7', flexGrow: 1 }}>
                  "{review.text}"
                </p>
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px', marginTop: 'auto' }}>
                  <div style={{ fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px' }}>{review.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{review.location} • {review.pkg}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section" id="cta-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="animate-fade-in-up">
            <span className="section-label">Begin Your Story</span>
            <h2 className="section-title" style={{ marginBottom: '16px' }}>
              Ready to Explore <em className="text-gold">Incredible India?</em>
            </h2>
            <p className="section-desc" style={{ marginBottom: '40px' }}>
              Let our travel architects craft a bespoke journey tailored to your dreams. 
              Every detail considered, every moment curated.
            </p>
            <Link to="/packages" className="btn btn-primary btn-lg">
              View All Packages
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
