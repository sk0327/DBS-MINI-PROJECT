import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import packages, { destinations, priceRanges, durations } from '../data/packages';

export default function Packages() {
  const [destination, setDestination] = useState('All Destinations');
  const [priceRange, setPriceRange] = useState(0);
  const [duration, setDuration] = useState(0);

  const filtered = useMemo(() => {
    return packages.filter(pkg => {
      const destMatch = destination === 'All Destinations' || pkg.destination === destination;
      const priceMatch = pkg.price >= priceRanges[priceRange].min && pkg.price < priceRanges[priceRange].max;
      const durMatch = pkg.durationDays >= durations[duration].min && pkg.durationDays <= durations[duration].max;
      return destMatch && priceMatch && durMatch;
    });
  }, [destination, priceRange, duration]);

  return (
    <main>
      {/* Hero Header */}
      <section className="packages-hero" id="packages-hero">
        <div className="container">
          <div className="section-header" style={{ marginBottom: '32px' }}>
            <span className="section-label animate-fade-in-up">Curated Journeys</span>
            <h1 className="section-title animate-fade-in-up delay-1">
              Our <em className="text-gold">Luxury</em> Packages
            </h1>
            <p className="section-desc animate-fade-in-up delay-2">
              Each itinerary is a labour of love — researched, refined, and perfected 
              to deliver an extraordinary Indian odyssey.
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Grid */}
      <section style={{ paddingBottom: '120px' }}>
        <div className="container">
          {/* Filters */}
          <div className="filters-bar animate-fade-in-up" id="package-filters">
            <select
              className="filter-select"
              value={destination}
              onChange={e => setDestination(e.target.value)}
              id="filter-destination"
            >
              {destinations.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>

            <select
              className="filter-select"
              value={priceRange}
              onChange={e => setPriceRange(Number(e.target.value))}
              id="filter-price"
            >
              {priceRanges.map((p, i) => (
                <option key={i} value={i}>{p.label}</option>
              ))}
            </select>

            <select
              className="filter-select"
              value={duration}
              onChange={e => setDuration(Number(e.target.value))}
              id="filter-duration"
            >
              {durations.map((d, i) => (
                <option key={i} value={i}>{d.label}</option>
              ))}
            </select>
          </div>

          {/* Results Count */}
          <div style={{ marginBottom: '28px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Showing <span style={{ color: 'var(--gold)' }}>{filtered.length}</span> {filtered.length === 1 ? 'package' : 'packages'}
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="packages-grid">
              {filtered.map((pkg, i) => (
                <Link
                  to={`/packages/${pkg.id}`}
                  key={pkg.id}
                  className={`package-card animate-fade-in-up delay-${Math.min(i + 1, 6)}`}
                  id={`package-card-${pkg.id}`}
                >
                  <div className="package-card-image">
                    <img src={pkg.image} alt={pkg.title} loading="lazy" />
                    <div className="package-card-badge">{pkg.duration}</div>
                    <div className="package-card-rating">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                      {pkg.rating}
                    </div>
                  </div>

                  <div className="package-card-body">
                    <div className="package-card-destination">{pkg.destination} · {pkg.region}</div>
                    <h3 className="package-card-title">{pkg.title}</h3>
                    <p className="package-card-subtitle">{pkg.subtitle}</p>
                    <div className="package-card-meta">
                      <div className="package-card-meta-item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
                        </svg>
                        {pkg.duration}
                      </div>
                      <div className="package-card-meta-item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                        </svg>
                        {pkg.groupSize}
                      </div>
                      <div className="package-card-meta-item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
                        </svg>
                        {pkg.difficulty}
                      </div>
                    </div>
                  </div>

                  <div className="package-card-footer">
                    <div className="package-card-price">
                      ₹{pkg.price.toLocaleString('en-IN')} <small>/ person</small>
                    </div>
                    <span className="btn btn-secondary btn-sm">View Details</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
              <h3>No packages found</h3>
              <p>Try adjusting your filters to discover more experiences.</p>
              <button className="btn btn-secondary" onClick={() => { setDestination('All Destinations'); setPriceRange(0); setDuration(0); }}>
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
