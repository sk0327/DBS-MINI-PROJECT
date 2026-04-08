import { useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import packages from '../data/packages';
import { AuthContext } from '../context/AuthContext';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pkg = packages.find(p => p.id === Number(id));

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    primaryKey: '',
    travelers: 2,
    travelDate: '',
    specialRequests: '',
  });

  const [submitted, setSubmitted] = useState(false);
  
  // Custom Mock Payment Gateway State
  const [showMockGateway, setShowMockGateway] = useState(false);
  const [processingState, setProcessingState] = useState('idle'); // idle, processing, success
  const [paymentMethod, setPaymentMethod] = useState('card'); // card, upi

  const { user } = useContext(AuthContext);

  if (!pkg) {
    return (
      <main className="section" style={{ paddingTop: 'calc(var(--nav-height) + 80px)', minHeight: '80vh' }}>
        <div className="container empty-state">
          <h3>Package Not Found</h3>
          <Link to="/packages" className="btn btn-primary">Browse Packages</Link>
        </div>
      </main>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const basePrice = pkg.price * form.travelers;
  const gst = Math.round(basePrice * 0.05);
  const total = basePrice + gst;

  const handlePaymentSuccess = () => {
    // Save booking to localStorage after successful Mock payment
    const bookings = JSON.parse(localStorage.getItem('itinera_bookings') || '[]');
    const newBooking = {
      id: Date.now(),
      packageId: pkg.id,
      packageTitle: pkg.title,
      destination: pkg.destination,
      duration: pkg.duration,
      travelers: form.travelers,
      travelDate: form.travelDate,
      totalPrice: total,
      status: 'Confirmed', // Automatically confirmed after mock payment success
      bookedAt: new Date().toISOString(),
      guestName: `${form.firstName} ${form.lastName}`,
      email: form.email,
      userId: user?.email || form.email, // Associate with current logged in user
      paymentId: `pay_${Math.random().toString(36).substring(2, 10)}`, // Random mock ID
    };
    bookings.push(newBooking);
    localStorage.setItem('itinera_bookings', JSON.stringify(bookings));

    setShowMockGateway(false);
    setSubmitted(true);
    setTimeout(() => navigate('/dashboard'), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Open our mock payment gateway instead of Razorpay
    setShowMockGateway(true);
    setProcessingState('idle');
  };

  const processMockPayment = (e) => {
    e?.preventDefault();
    setProcessingState('processing');
    
    // Simulate network delay
    setTimeout(() => {
      setProcessingState('success');
      
      // Complete flow after showing success
      setTimeout(() => {
        handlePaymentSuccess();
      }, 800);
    }, 2000);
  };

  if (submitted) {
    return (
      <main className="booking-page">
        <div className="container" style={{ textAlign: 'center', paddingTop: '120px' }}>
          <div className="animate-fade-in-up">
            <div style={{
              width: '80px', height: '80px', borderRadius: '50%',
              background: 'rgba(74, 222, 128, 0.1)', border: '2px solid var(--status-confirmed)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 24px', fontSize: '2rem', color: 'var(--status-confirmed)'
            }}>✓</div>
            <h2 style={{ marginBottom: '12px' }}>Booking Confirmed!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Thank you for choosing Itinera. Your journey to <strong style={{ color: 'var(--gold)' }}>{pkg.destination}</strong> awaits.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Redirecting to your dashboard...
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="booking-page" id="booking-page">
      <div className="container">
        <Link to={`/packages/${pkg.id}`} className="back-link animate-fade-in-up">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Back to {pkg.title}
        </Link>

        <div className="section-header" style={{ textAlign: 'left', marginBottom: '48px' }}>
          <span className="section-label animate-fade-in-up">Booking</span>
          <h1 className="section-title animate-fade-in-up delay-1">Complete Your Reservation</h1>
        </div>

        <div className="booking-layout">
          {/* Form */}
          <form onSubmit={handleSubmit} className="animate-fade-in-up delay-2" id="booking-form">
            <h3 style={{ marginBottom: '28px' }}>Traveller Details</h3>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="firstName">First Name</label>
                <input
                  type="text" id="firstName" name="firstName" className="form-input"
                  placeholder="Enter first name" value={form.firstName}
                  onChange={handleChange} required pattern="[A-Za-z]+" title="First name can only contain letters"
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="lastName">Last Name</label>
                <input
                  type="text" id="lastName" name="lastName" className="form-input"
                  placeholder="Enter last name" value={form.lastName}
                  onChange={handleChange} required pattern="[A-Za-z]+" title="Last name can only contain letters"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input
                  type="email" id="email" name="email" className="form-input"
                  placeholder="you@example.com" value={form.email}
                  onChange={handleChange} required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="phone">Phone Number</label>
                <input
                  type="tel" id="phone" name="phone" className="form-input"
                  placeholder="+91 98765 43210" value={form.phone}
                  onChange={handleChange} required pattern="\d+" title="Phone number must contain only digits"
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '16px' }}>
              <label className="form-label" htmlFor="primaryKey">ID Proof Number (Primary Key)</label>
              <input
                type="text" id="primaryKey" name="primaryKey" className="form-input"
                placeholder="Aadhar / Passport Number" value={form.primaryKey}
                onChange={handleChange} required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="travelers">Number of Travellers</label>
                <input
                  type="number" id="travelers" name="travelers" className="form-input"
                  min="1" max="14" value={form.travelers}
                  onChange={handleChange} required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="travelDate">Preferred Travel Date</label>
                <input
                  type="date" id="travelDate" name="travelDate" className="form-input"
                  value={form.travelDate}
                  onChange={handleChange} required
                  style={{ colorScheme: 'dark' }}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="specialRequests">Special Requests</label>
              <textarea
                id="specialRequests" name="specialRequests" className="form-textarea"
                placeholder="Dietary preferences, accessibility needs, celebrations..."
                value={form.specialRequests}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '8px' }} id="confirm-booking-btn">
              Confirm Booking — ₹{total.toLocaleString('en-IN')}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </form>

          {/* Summary Sidebar */}
          <div className="booking-summary animate-fade-in-up delay-3" id="booking-summary">
            <h4 style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '20px' }}>
              Booking Summary
            </h4>

            <div className="summary-package">
              <div className="summary-package-image">
                <img src={pkg.image} alt={pkg.title} />
              </div>
              <div className="summary-package-info">
                <h4>{pkg.title}</h4>
                <p>{pkg.destination} · {pkg.duration}</p>
              </div>
            </div>

            <div className="summary-line">
              <span>Package Price</span>
              <span>₹{pkg.price.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-line">
              <span>Travellers</span>
              <span>× {form.travelers}</span>
            </div>
            <div className="summary-line">
              <span>Subtotal</span>
              <span>₹{basePrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-line">
              <span>GST (5%)</span>
              <span>₹{gst.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-line total">
              <span>Total Amount</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>

            <div style={{ marginTop: '24px', padding: '16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--gold)' }}>Secure Booking</span>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                Free cancellation up to 14 days before departure. 
                Your payment details are encrypted and secure.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mock Payment Gateway Modal */}
      {showMockGateway && (
        <div className="modal-overlay" style={{ zIndex: 9999 }}>
          <div className="modal" style={{ maxWidth: '420px', textAlign: 'center' }}>
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '56px', height: '56px', borderRadius: '50%', background: 'var(--bg-secondary)', border: '1px solid var(--border)', marginBottom: '16px' }}>
                <span className="logo-accent" style={{ fontSize: '1.2rem', color: 'var(--gold)' }}>✦</span>
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Secure Checkout</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Choose your payment method</p>
            </div>
            
            <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', marginBottom: '20px', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '1rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Amount to Pay</span>
                <span style={{ color: 'var(--gold)', fontWeight: '600' }}>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {processingState === 'idle' && (
              <form onSubmit={processMockPayment}>
                {/* Tabs */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', background: 'var(--bg-primary)', padding: '6px', borderRadius: 'var(--radius-sm)' }}>
                  <button 
                    type="button"
                    className="btn" 
                    onClick={() => setPaymentMethod('card')}
                    style={{ flex: 1, padding: '10px', background: paymentMethod === 'card' ? 'var(--bg-secondary)' : 'transparent', color: paymentMethod === 'card' ? 'var(--text-primary)' : 'var(--text-muted)' }}
                  >
                    Credit / Debit Card
                  </button>
                  <button 
                    type="button"
                    className="btn" 
                    onClick={() => setPaymentMethod('upi')}
                    style={{ flex: 1, padding: '10px', background: paymentMethod === 'upi' ? 'var(--bg-secondary)' : 'transparent', color: paymentMethod === 'upi' ? 'var(--text-primary)' : 'var(--text-muted)' }}
                  >
                    UPI / QR
                  </button>
                </div>

                {/* Card Flow */}
                {paymentMethod === 'card' && (
                  <div style={{ textAlign: 'left', marginBottom: '24px' }}>
                    <div style={{ marginBottom: '12px' }}>
                      <input type="text" className="form-input" style={{ background: 'var(--bg-primary)' }} placeholder="Card Number (0000 0000 0000 0000)" required />
                    </div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <input type="text" className="form-input" style={{ background: 'var(--bg-primary)' }} placeholder="MM/YY" required />
                      <input type="password" className="form-input" style={{ background: 'var(--bg-primary)' }} placeholder="CVV" maxLength={4} required />
                    </div>
                  </div>
                )}

                {/* UPI Flow */}
                {paymentMethod === 'upi' && (
                  <div style={{ textAlign: 'center', marginBottom: '24px', background: 'var(--bg-primary)', padding: '24px', borderRadius: 'var(--radius-sm)' }}>
                    <div style={{ background: 'white', display: 'inline-block', padding: '12px', borderRadius: '8px', marginBottom: '16px' }}>
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=itinera@mock&pn=Itinera+Travel&am=${total}`} 
                        alt="UPI QR Code" 
                        style={{ display: 'block' }}
                      />
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '12px' }}>Scan with any UPI app to pay</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                      <hr style={{ flex: 1, borderColor: 'var(--border)' }} />
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>OR ENTER ID</span>
                      <hr style={{ flex: 1, borderColor: 'var(--border)' }} />
                    </div>
                    <input type="text" className="form-input" style={{ background: 'transparent', textAlign: 'center', marginTop: '12px' }} placeholder="yourid@upi" />
                  </div>
                )}

                <button 
                  type="submit"
                  className="btn btn-primary" 
                  style={{ width: '100%', marginBottom: '12px' }}
                >
                  Pay ₹{total.toLocaleString('en-IN')} Securely
                </button>
                <button 
                  type="button"
                  onClick={() => setShowMockGateway(false)}
                  className="btn btn-secondary" 
                  style={{ width: '100%', border: 'none' }}
                >
                  Cancel
                </button>
              </form>
            )}

            {processingState === 'processing' && (
              <div style={{ padding: '24px 0' }}>
                <div style={{ width: '32px', height: '32px', border: '3px solid var(--border)', borderTopColor: 'var(--gold)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 16px' }}></div>
                <p style={{ color: 'var(--gold)', fontWeight: '500' }}>Processing Payment...</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>Please do not close this window.</p>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
              </div>
            )}

            {processingState === 'success' && (
              <div style={{ padding: '24px 0', animation: 'fadeInUp 0.3s ease-out' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(74, 222, 128, 0.1)', border: '2px solid var(--status-confirmed)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: 'var(--status-confirmed)', fontSize: '1.5rem' }}>
                  ✓
                </div>
                <p style={{ color: 'var(--status-confirmed)', fontWeight: '600', fontSize: '1.1rem' }}>Payment Successful!</p>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
