import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('itinera_bookings') || '[]');
    // Filter bookings only for the currently logged in user (unless admin somehow accesses it)
    const userBookings = stored.filter(b => b.userId === user?.email || b.email === user?.email);
    setBookings(userBookings.sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt)));
  }, [user]);

  const confirmed = bookings.filter(b => b.status === 'Confirmed').length;
  const pending = bookings.filter(b => b.status === 'Pending').length;
  const totalSpent = bookings
    .filter(b => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + b.totalPrice, 0);

  const handleCancel = (id) => {
    const updated = bookings.map(b =>
      b.id === id ? { ...b, status: 'Cancelled' } : b
    );
    setBookings(updated);
    localStorage.setItem('itinera_bookings', JSON.stringify(updated));
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  };

  const getBadgeClass = (status) => {
    switch (status) {
      case 'Confirmed': return 'badge badge-confirmed';
      case 'Pending': return 'badge badge-pending';
      case 'Cancelled': return 'badge badge-cancelled';
      default: return 'badge';
    }
  };

  return (
    <main className="dashboard-page" id="dashboard-page">
      <div className="container">
        <div className="dashboard-header animate-fade-in-up">
          <h1>My <em className="text-gold">Dashboard</em></h1>
          <p>Track your bookings and upcoming journeys across India.</p>
        </div>

        {/* Stats */}
        <div className="dashboard-stats animate-fade-in-up delay-1">
          <div className="dashboard-stat-card">
            <h4>Total Bookings</h4>
            <div className="value">{bookings.length}</div>
          </div>
          <div className="dashboard-stat-card">
            <h4>Active Trips</h4>
            <div className="value">{confirmed + pending}</div>
          </div>
          <div className="dashboard-stat-card">
            <h4>Total Invested</h4>
            <div className="value">₹{totalSpent.toLocaleString('en-IN')}</div>
          </div>
        </div>

        {/* Bookings Table */}
        {bookings.length > 0 ? (
          <div className="table-container animate-fade-in-up delay-2" id="bookings-table">
            <div className="table-header">
              <h3>Booking History</h3>
              <Link to="/packages" className="btn btn-secondary btn-sm">
                Book New Trip
              </Link>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Package</th>
                  <th>Destination</th>
                  <th>Travel Date</th>
                  <th>Travellers</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => (
                  <tr key={booking.id}>
                    <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                      {booking.packageTitle}
                    </td>
                    <td>{booking.destination}</td>
                    <td>{booking.travelDate ? formatDate(booking.travelDate) : '—'}</td>
                    <td>{booking.travelers}</td>
                    <td style={{ color: 'var(--gold-light)', fontWeight: 600 }}>
                      ₹{booking.totalPrice.toLocaleString('en-IN')}
                    </td>
                    <td>
                      <span className={getBadgeClass(booking.status)}>
                        <span className="badge-dot" />
                        {booking.status}
                      </span>
                    </td>
                    <td>
                      {booking.status !== 'Cancelled' ? (
                        <button
                          className="btn btn-sm"
                          style={{ color: 'var(--status-cancelled)', padding: '6px 12px', fontSize: '0.75rem' }}
                          onClick={() => handleCancel(booking.id)}
                        >
                          Cancel
                        </button>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state animate-fade-in-up delay-2">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
            </svg>
            <h3>No Bookings Yet</h3>
            <p>Start exploring India's most extraordinary destinations and book your first journey.</p>
            <Link to="/packages" className="btn btn-primary">
              Explore Packages
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
