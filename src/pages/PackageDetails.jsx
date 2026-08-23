import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Clock,
  Users,
  Star,
  CheckCircle2,
  XCircle,
  Calendar,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  ChevronDown,
  ChevronUp,
  MapPin,
  IndianRupee,
} from 'lucide-react';
import { travelApi } from '../services/api';
import Button from '../components/Button';
import Loading from '../components/Loading';

export const PackageDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openDay, setOpenDay] = useState(1);

  // Booking Sidebar State
  const [travelers, setTravelers] = useState(2);
  const [departureDate, setDepartureDate] = useState('2026-10-15');

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        setLoading(true);
        const data = await travelApi.getPackageById(id);
        setPkg(data);
      } catch (err) {
        console.error('Failed to load package details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPackage();
  }, [id]);

  if (loading) {
    return <Loading text="Loading Indian package details & daily itinerary..." fullPage />;
  }

  if (!pkg) {
    return (
      <div className="container section-padding" style={{ textAlign: 'center' }}>
        <h2>Tour Package Not Found</h2>
        <p style={{ margin: '1rem 0' }}>The travel package you are looking for does not exist.</p>
        <Link to="/packages">
          <Button variant="primary">Back to Indian Packages</Button>
        </Link>
      </div>
    );
  }

  const subtotal = pkg.price * travelers;

  return (
    <div className="package-details-page">
      {/* Top Breadcrumb Header */}
      <div style={{ background: '#ffffff', borderBottom: '1px solid var(--border-light)', padding: '1rem 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/packages" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
            <ArrowLeft size={16} /> Back to Indian Tour Packages
          </Link>
          <span className="badge badge-accent">
            <Sparkles size={12} /> {pkg.badge || 'Curated Indian Tour'}
          </span>
        </div>
      </div>

      {/* Hero Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '3rem 0 3.5rem' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--primary-300)', fontSize: '0.95rem', fontWeight: '600' }}>
            <MapPin size={16} />
            <span>{pkg.destinationName} (India)</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#ffffff', marginBottom: '1.25rem', lineHeight: '1.25' }}>
            {pkg.title}
          </h1>

          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Clock size={18} color="var(--primary-400)" />
              <span style={{ fontWeight: '600' }}>{pkg.durationDays} Days / {pkg.durationNights} Nights</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Users size={18} color="var(--primary-400)" />
              <span style={{ fontWeight: '600' }}>{pkg.groupSize}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Star size={18} fill="#f59e0b" color="#f59e0b" />
              <span style={{ fontWeight: '700' }}>{pkg.rating || 4.9}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid: Details & Booking Sidebar */}
      <section className="container section-padding">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem', alignItems: 'start' }}>
          {/* Left Column: Itinerary Timeline & Inclusions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {/* Package Main Image */}
            <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', height: '360px' }}>
              <img src={pkg.image} alt={pkg.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            {/* Inclusions vs Exclusions */}
            <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>What's Included & Excluded</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                <div className="card" style={{ padding: '1.5rem', backgroundColor: 'var(--success-bg)', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
                  <h3 style={{ fontSize: '1.15rem', color: '#065f46', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={20} color="var(--success)" /> Inclusions
                  </h3>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {pkg.inclusions && pkg.inclusions.map((item, index) => (
                      <li key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.9rem', color: '#065f46' }}>
                        <span style={{ color: 'var(--success)', fontWeight: '700' }}>✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card" style={{ padding: '1.5rem', backgroundColor: 'var(--danger-bg)', borderColor: 'rgba(239, 68, 68, 0.2)' }}>
                  <h3 style={{ fontSize: '1.15rem', color: '#991b1b', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <XCircle size={20} color="var(--danger)" /> Exclusions
                  </h3>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {pkg.exclusions && pkg.exclusions.map((item, index) => (
                      <li key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.9rem', color: '#991b1b' }}>
                        <span style={{ color: 'var(--danger)', fontWeight: '700' }}>✕</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Day-by-Day Itinerary Accordion */}
            {pkg.itinerary && pkg.itinerary.length > 0 && (
              <div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>
                  Full Day-by-Day Itinerary ({pkg.itinerary.length} Days)
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {pkg.itinerary.map((dayItem) => {
                    const isOpen = openDay === dayItem.day;
                    return (
                      <div
                        key={dayItem.day}
                        className="card"
                        style={{
                          padding: '1.25rem 1.5rem',
                          cursor: 'pointer',
                          borderColor: isOpen ? 'var(--primary-400)' : 'var(--border-card)',
                        }}
                        onClick={() => setOpenDay(isOpen ? null : dayItem.day)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span className="day-pill">Day {dayItem.day}</span>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{dayItem.title}</h3>
                          </div>
                          {isOpen ? <ChevronUp size={20} color="var(--text-muted)" /> : <ChevronDown size={20} color="var(--text-muted)" />}
                        </div>

                        {isOpen && (
                          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                              {dayItem.description}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Interactive Booking Sidebar (INR) */}
          <div style={{ position: 'sticky', top: 'calc(var(--navbar-height) + 1.5rem)' }}>
            <div className="card" style={{ padding: '2rem', boxShadow: 'var(--shadow-xl)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-light)' }}>
                <div>
                  {pkg.originalPrice && (
                    <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      ₹{pkg.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary-800)' }}>
                    ₹{pkg.price.toLocaleString('en-IN')}
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}> / traveler</span>
                  </div>
                </div>
                <span className="badge badge-accent">
                  Verified Indian Tour
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Departure Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Number of Travelers</label>
                  <select
                    className="form-control"
                    value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value))}
                  >
                    <option value={1}>1 Solo Explorer</option>
                    <option value={2}>2 Travelers (Pair)</option>
                    <option value={3}>3 Travelers</option>
                    <option value={4}>4 Travelers (Family)</option>
                  </select>
                </div>
              </div>

              {/* Price Calculation Box in INR */}
              <div style={{ background: 'var(--bg-main)', padding: '1.25rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  <span>₹{pkg.price.toLocaleString('en-IN')} × {travelers} Travelers</span>
                  <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  <span>State Permits & GST</span>
                  <span style={{ color: 'var(--success)', fontWeight: '700' }}>INCLUDED</span>
                </div>
                <div style={{ height: '1px', background: 'var(--border-light)', margin: '0.5rem 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: '800' }}>
                  <span>Total Amount</span>
                  <span style={{ color: 'var(--primary-800)' }}>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <Link to={`/booking?packageId=${pkg.id}&travelers=${travelers}&date=${departureDate}`}>
                <Button variant="primary" size="lg" fullWidth icon={ArrowRight} iconPosition="right">
                  Proceed to Booking (INR)
                </Button>
              </Link>

              <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <ShieldCheck size={16} color="var(--success)" />
                <span>Instant Confirmation • Best Indian Price Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PackageDetails;
