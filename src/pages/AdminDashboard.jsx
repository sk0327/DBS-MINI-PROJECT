import { useState, useEffect } from 'react';
import packagesData from '../data/packages';

const tabs = [
  { id: 'packages', label: 'Packages', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg> },
  { id: 'bookings', label: 'Bookings', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg> },
  { id: 'analytics', label: 'Analytics', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg> },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('packages');
  const [adminPackages, setAdminPackages] = useState(packagesData);
  const [bookings, setBookings] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingPkg, setEditingPkg] = useState(null);
  const [form, setForm] = useState({ title: '', destination: '', price: '', duration: '', subtitle: '' });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('itinera_bookings') || '[]');
    setBookings(stored.sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt)));
  }, []);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  const getBadgeClass = (status) => {
    switch (status) {
      case 'Confirmed': return 'badge badge-confirmed';
      case 'Pending': return 'badge badge-pending';
      case 'Cancelled': return 'badge badge-cancelled';
      default: return 'badge';
    }
  };

  const openAddModal = () => {
    setEditingPkg(null);
    setForm({ title: '', destination: '', price: '', duration: '', subtitle: '' });
    setShowModal(true);
  };

  const openEditModal = (pkg) => {
    setEditingPkg(pkg);
    setForm({
      title: pkg.title,
      destination: pkg.destination,
      price: String(pkg.price),
      duration: pkg.duration,
      subtitle: pkg.subtitle || '',
    });
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingPkg) {
      setAdminPackages(prev =>
        prev.map(p => p.id === editingPkg.id ? { ...p, ...form, price: Number(form.price) } : p)
      );
    } else {
      const newPkg = {
        ...form,
        id: Date.now(),
        price: Number(form.price),
        rating: 0,
        reviews: 0,
        region: 'India',
        durationDays: parseInt(form.duration) || 5,
        image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80',
        highlights: [],
        itinerary: [],
        included: [],
        excluded: [],
        accommodation: 'TBD',
        transport: 'TBD',
        meals: 'TBD',
        groupSize: '2–10',
        difficulty: 'Easy',
        bestSeason: 'October – March',
        gallery: [],
        description: '',
      };
      setAdminPackages(prev => [newPkg, ...prev]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setAdminPackages(prev => prev.filter(p => p.id !== id));
  };

  const handleStatusChange = (bookingId, newStatus) => {
    const updated = bookings.map(b =>
      b.id === bookingId ? { ...b, status: newStatus } : b
    );
    setBookings(updated);
    localStorage.setItem('itinera_bookings', JSON.stringify(updated));
  };

  // Analytics
  const totalRevenue = bookings.filter(b => b.status !== 'Cancelled').reduce((s, b) => s + b.totalPrice, 0);
  const avgBookingValue = bookings.length > 0 ? Math.round(totalRevenue / bookings.filter(b => b.status !== 'Cancelled').length) || 0 : 0;
  const destBreakdown = bookings.reduce((acc, b) => {
    acc[b.destination] = (acc[b.destination] || 0) + 1;
    return acc;
  }, {});

  return (
    <main className="admin-layout" id="admin-dashboard">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div style={{ padding: '0 28px', marginBottom: '32px' }}>
          <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: 'var(--gold)' }}>Admin Panel</h4>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Manage Itinera</p>
        </div>

        <div className="admin-sidebar-section">Navigation</div>
        <ul className="admin-sidebar-nav">
          {tabs.map(tab => (
            <li key={tab.id}>
              <button
                className={activeTab === tab.id ? 'active' : ''}
                onClick={() => setActiveTab(tab.id)}
                id={`admin-tab-${tab.id}`}
              >
                {tab.icon}
                {tab.label}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Content */}
      <div className="admin-content">
        {/* ─── PACKAGES TAB ─── */}
        {activeTab === 'packages' && (
          <div className="animate-fade-in">
            <div className="admin-content-header">
              <div>
                <h2>Manage Packages</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
                  {adminPackages.length} packages available
                </p>
              </div>
              <button className="btn btn-primary" onClick={openAddModal} id="add-package-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
                Add Package
              </button>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Package</th>
                    <th>Destination</th>
                    <th>Duration</th>
                    <th>Price</th>
                    <th>Rating</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {adminPackages.map(pkg => (
                    <tr key={pkg.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{
                            width: '48px', height: '36px', borderRadius: '6px', overflow: 'hidden', flexShrink: 0
                          }}>
                            <img src={pkg.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </div>
                          <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{pkg.title}</span>
                        </div>
                      </td>
                      <td>{pkg.destination}</td>
                      <td>{pkg.duration}</td>
                      <td style={{ color: 'var(--gold-light)', fontWeight: 600 }}>₹{pkg.price.toLocaleString('en-IN')}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                          </svg>
                          {pkg.rating}
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            className="btn btn-sm btn-secondary"
                            onClick={() => openEditModal(pkg)}
                            style={{ padding: '6px 14px' }}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm"
                            onClick={() => handleDelete(pkg.id)}
                            style={{ padding: '6px 14px', color: 'var(--status-cancelled)', border: '1px solid rgba(248,113,113,0.2)' }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── BOOKINGS TAB ─── */}
        {activeTab === 'bookings' && (
          <div className="animate-fade-in">
            <div className="admin-content-header">
              <div>
                <h2>All Bookings</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
                  {bookings.length} total bookings
                </p>
              </div>
            </div>

            {bookings.length > 0 ? (
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Guest</th>
                      <th>Package</th>
                      <th>Travel Date</th>
                      <th>Travellers</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map(b => (
                      <tr key={b.id}>
                        <td>
                          <div>
                            <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{b.guestName}</div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{b.email}</div>
                          </div>
                        </td>
                        <td>{b.packageTitle}</td>
                        <td>{b.travelDate ? formatDate(b.travelDate) : '—'}</td>
                        <td>{b.travelers}</td>
                        <td style={{ color: 'var(--gold-light)', fontWeight: 600 }}>₹{b.totalPrice.toLocaleString('en-IN')}</td>
                        <td>
                          <span className={getBadgeClass(b.status)}>
                            <span className="badge-dot" />
                            {b.status}
                          </span>
                        </td>
                        <td>
                          {b.status === 'Pending' && (
                            <div style={{ display: 'flex', gap: '6px' }}>
                              <button
                                className="btn btn-sm"
                                style={{ padding: '5px 12px', color: 'var(--status-confirmed)', border: '1px solid rgba(74,222,128,0.2)', fontSize: '0.73rem' }}
                                onClick={() => handleStatusChange(b.id, 'Confirmed')}
                              >
                                Confirm
                              </button>
                              <button
                                className="btn btn-sm"
                                style={{ padding: '5px 12px', color: 'var(--status-cancelled)', border: '1px solid rgba(248,113,113,0.2)', fontSize: '0.73rem' }}
                                onClick={() => handleStatusChange(b.id, 'Cancelled')}
                              >
                                Reject
                              </button>
                            </div>
                          )}
                          {b.status !== 'Pending' && (
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <h3>No bookings yet</h3>
                <p>Bookings made by users will appear here.</p>
              </div>
            )}
          </div>
        )}

        {/* ─── ANALYTICS TAB ─── */}
        {activeTab === 'analytics' && (
          <div className="animate-fade-in">
            <div className="admin-content-header">
              <h2>Analytics Overview</h2>
            </div>

            <div className="dashboard-stats" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              <div className="dashboard-stat-card">
                <h4>Total Revenue</h4>
                <div className="value">₹{totalRevenue.toLocaleString('en-IN')}</div>
              </div>
              <div className="dashboard-stat-card">
                <h4>Total Bookings</h4>
                <div className="value">{bookings.length}</div>
              </div>
              <div className="dashboard-stat-card">
                <h4>Avg. Booking Value</h4>
                <div className="value">₹{avgBookingValue.toLocaleString('en-IN')}</div>
              </div>
              <div className="dashboard-stat-card">
                <h4>Active Packages</h4>
                <div className="value">{adminPackages.length}</div>
              </div>
            </div>

            {/* Destination Breakdown */}
            <div className="table-container" style={{ marginTop: '32px' }}>
              <div className="table-header">
                <h3>Bookings by Destination</h3>
              </div>
              {Object.keys(destBreakdown).length > 0 ? (
                <div style={{ padding: '24px 28px' }}>
                  {Object.entries(destBreakdown)
                    .sort(([, a], [, b]) => b - a)
                    .map(([dest, count]) => {
                      const pct = Math.round((count / bookings.length) * 100);
                      return (
                        <div key={dest} style={{ marginBottom: '20px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{dest}</span>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{count} bookings ({pct}%)</span>
                          </div>
                          <div style={{
                            width: '100%', height: '6px', background: 'var(--bg-secondary)',
                            borderRadius: '3px', overflow: 'hidden'
                          }}>
                            <div style={{
                              width: `${pct}%`, height: '100%',
                              background: 'var(--gold-gradient)', borderRadius: '3px',
                              transition: 'width 0.8s var(--ease-out)'
                            }} />
                          </div>
                        </div>
                      );
                    })}
                </div>
              ) : (
                <div style={{ padding: '40px 28px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No booking data available yet.
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} id="package-modal">
            <div className="modal-header">
              <h2>{editingPkg ? 'Edit Package' : 'Add New Package'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label">Package Title</label>
                <input
                  className="form-input" value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="e.g. Royal Rajasthan Heritage" required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Subtitle</label>
                <input
                  className="form-input" value={form.subtitle}
                  onChange={e => setForm(f => ({ ...f, subtitle: e.target.value }))}
                  placeholder="e.g. Palaces, Forts & Desert Sunsets"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Destination</label>
                  <input
                    className="form-input" value={form.destination}
                    onChange={e => setForm(f => ({ ...f, destination: e.target.value }))}
                    placeholder="e.g. Rajasthan" required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Duration</label>
                  <input
                    className="form-input" value={form.duration}
                    onChange={e => setForm(f => ({ ...f, duration: e.target.value }))}
                    placeholder="e.g. 7 Days / 6 Nights" required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Price per Person (₹)</label>
                <input
                  type="number" className="form-input" value={form.price}
                  onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                  placeholder="e.g. 85000" required
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  {editingPkg ? 'Save Changes' : 'Create Package'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
