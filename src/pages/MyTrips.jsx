import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  CheckCircle2,
  AlertCircle,
  FileText,
  XCircle,
  ArrowRight,
  Download,
  ShieldCheck,
  Hotel,
} from 'lucide-react';
import { useTrips } from '../context/TripContext';
import Button from '../components/Button';

export const MyTrips = () => {
  const { bookings, cancelBooking } = useTrips();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedVoucher, setSelectedVoucher] = useState(null);

  const upcoming = bookings.filter((b) => b.status === 'Confirmed');
  const completed = bookings.filter((b) => b.status === 'Completed');
  const cancelled = bookings.filter((b) => b.status === 'Cancelled');

  const getActiveList = () => {
    if (activeTab === 'upcoming') return upcoming;
    if (activeTab === 'completed') return completed;
    return cancelled;
  };

  const handleCancelClick = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking? A 100% refund will be processed to your original payment method.')) {
      cancelBooking(bookingId);
    }
  };

  return (
    <div className="my-trips-page">
      {/* Header Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '3.5rem 0 3rem' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <span className="section-badge" style={{ background: 'rgba(20, 184, 166, 0.2)', color: 'var(--primary-300)' }}>
              Booking Management
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: '#ffffff', marginBottom: '0.5rem' }}>
              My Trips & Bookings
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '1rem' }}>
              Track all your upcoming journeys, past adventures, and travel vouchers.
            </p>
          </div>
          <Link to="/planner">
            <Button variant="accent" size="md">
              Plan New Trip
            </Button>
          </Link>
        </div>
      </section>

      {/* Tabs Row */}
      <div style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container" style={{ display: 'flex', gap: '1.5rem' }}>
          <button
            type="button"
            className="btn btn-ghost"
            style={{
              borderRadius: 0,
              borderBottom: activeTab === 'upcoming' ? '3px solid var(--primary-600)' : 'none',
              fontWeight: '700',
              color: activeTab === 'upcoming' ? 'var(--primary-700)' : 'var(--text-secondary)',
              padding: '1rem 0.5rem',
            }}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming Trips ({upcoming.length})
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            style={{
              borderRadius: 0,
              borderBottom: activeTab === 'completed' ? '3px solid var(--primary-600)' : 'none',
              fontWeight: '700',
              color: activeTab === 'completed' ? 'var(--primary-700)' : 'var(--text-secondary)',
              padding: '1rem 0.5rem',
            }}
            onClick={() => setActiveTab('completed')}
          >
            Past Adventures ({completed.length})
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            style={{
              borderRadius: 0,
              borderBottom: activeTab === 'cancelled' ? '3px solid var(--primary-600)' : 'none',
              fontWeight: '700',
              color: activeTab === 'cancelled' ? 'var(--primary-700)' : 'var(--text-secondary)',
              padding: '1rem 0.5rem',
            }}
            onClick={() => setActiveTab('cancelled')}
          >
            Cancelled ({cancelled.length})
          </button>
        </div>
      </div>

      {/* Bookings List */}
      <section className="container section-padding">
        {getActiveList().length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {getActiveList().map((booking) => (
              <div key={booking.id} className="card" style={{ padding: '1.75rem', display: 'grid', gridTemplateColumns: '180px 1fr auto', gap: '2rem', alignItems: 'center' }}>
                {/* Media Image */}
                <div style={{ height: '140px', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                  <img src={booking.image} alt={booking.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>

                {/* Details */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                    <span className="badge badge-primary">Ref: {booking.id}</span>
                    <span
                      className={`badge ${
                        booking.status === 'Confirmed'
                          ? 'badge-success'
                          : booking.status === 'Completed'
                          ? 'badge-primary'
                          : 'badge-danger'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{booking.title}</h3>

                  <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Calendar size={15} color="var(--primary-600)" />
                      <span>{booking.startDate} to {booking.endDate}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Hotel size={15} color="var(--primary-600)" />
                      <span>{booking.hotel}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span>{booking.travelers} Travelers • Total Paid: <strong>₹{(booking.totalPrice || 0).toLocaleString('en-IN')}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <Button
                    variant="outline"
                    size="sm"
                    icon={FileText}
                    onClick={() => setSelectedVoucher(booking)}
                  >
                    View Voucher
                  </Button>
                  {booking.status === 'Confirmed' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      style={{ color: 'var(--danger)' }}
                      onClick={() => handleCancelClick(booking.id)}
                    >
                      Cancel Booking
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Calendar size={32} />
            </div>
            <h3 className="empty-state-title">No {activeTab} trips found</h3>
            <p className="empty-state-desc">
              You do not have any trips in this category yet. Explore our curated destinations or build a custom itinerary!
            </p>
            <Link to="/destinations">
              <Button variant="primary" icon={ArrowRight} iconPosition="right">
                Explore Destinations
              </Button>
            </Link>
          </div>
        )}
      </section>

      {/* Travel Voucher Modal */}
      {selectedVoucher && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: '1.5rem',
          }}
          onClick={() => setSelectedVoucher(null)}
        >
          <div
            className="card"
            style={{ width: '100%', maxWidth: '560px', padding: '2.5rem', position: 'relative' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px dashed var(--border-light)', paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
              <div>
                <span className="badge badge-success">Official TripSync Travel Pass</span>
                <h3 style={{ fontSize: '1.35rem', marginTop: '0.35rem' }}>Booking Voucher #{selectedVoucher.id}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVoucher(null)}
                style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700' }}>EXPERIENCE</span>
                <p style={{ fontWeight: '700', fontSize: '1.1rem' }}>{selectedVoucher.title}</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700' }}>DATES</span>
                  <p style={{ fontWeight: '600' }}>{selectedVoucher.startDate} - {selectedVoucher.endDate}</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700' }}>GUESTS</span>
                  <p style={{ fontWeight: '600' }}>{selectedVoucher.travelers} Travelers</p>
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700' }}>ACCOMMODATION</span>
                <p style={{ fontWeight: '600' }}>{selectedVoucher.hotel}</p>
              </div>

              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700' }}>PAYMENT STATUS</span>
                <p style={{ fontWeight: '700', color: 'var(--success)' }}>{selectedVoucher.paymentStatus} (₹{(selectedVoucher.totalPrice || 0).toLocaleString('en-IN')})</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <Button variant="primary" size="md" icon={Download} onClick={() => window.print()}>
                Download / Print Voucher
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyTrips;
