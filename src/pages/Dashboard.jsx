import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Globe,
  Heart,
  Award,
  Sparkles,
  ArrowRight,
  MapPin,
  Clock,
  Compass,
  CheckCircle2,
  Plane,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTrips } from '../context/TripContext';
import { USER_MOCK_DATA, DESTINATIONS } from '../services/mockData';
import DestinationCard from '../components/DestinationCard';
import Button from '../components/Button';

export const Dashboard = () => {
  const { user } = useAuth();
  const { bookings, wishlist } = useTrips();

  const currentUser = user || USER_MOCK_DATA.profile;
  const upcomingBookings = bookings.filter((b) => b.status === 'Confirmed');
  const nextTrip = upcomingBookings[0];

  const recommendedDestinations = DESTINATIONS.slice(0, 3);

  return (
    <div className="dashboard-page">
      {/* Dashboard Top Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '3.5rem 0 3rem' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <img
                src={currentUser.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'}
                alt={currentUser.name}
                style={{ width: '72px', height: '72px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--primary-400)' }}
              />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <h1 style={{ fontSize: '1.85rem', color: '#ffffff' }}>
                    Welcome back, {currentUser.name.split(' ')[0]}!
                  </h1>
                  <span className="badge badge-accent">
                    <Award size={12} /> {currentUser.tier || 'Gold Traveler'}
                  </span>
                </div>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
                  Member since {currentUser.memberSince || '2024'} • {currentUser.email}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <Link to="/planner">
                <Button variant="accent" size="md" icon={Sparkles}>
                  Plan New Trip
                </Button>
              </Link>
              <Link to="/destinations">
                <Button variant="primary" size="md" icon={Compass}>
                  Explore Escapes
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Metrics Strip */}
      <div className="container" style={{ marginTop: '-2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
          <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--primary-100)', color: 'var(--primary-700)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Calendar size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '800' }}>{upcomingBookings.length}</div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Upcoming Adventures</span>
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--info-bg)', color: 'var(--info)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Globe size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '800' }}>14</div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Indian States Explored</span>
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Heart size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '800' }}>{wishlist.length}</div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Saved in Wishlist</span>
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--accent-100)', color: 'var(--coral-500)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Award size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '800' }}>4,850</div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>TripSync Points (₹2,425 Value)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <section className="container section-padding">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2.5rem', alignItems: 'start' }}>
          {/* Left Column: Next Trip & Recommended */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {/* Next Upcoming Adventure Card */}
            {nextTrip ? (
              <div className="card" style={{ padding: '2rem', borderLeft: '6px solid var(--primary-600)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                  <div>
                    <span className="badge badge-success" style={{ marginBottom: '0.5rem' }}>
                      Next Adventure • Confirmed
                    </span>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{nextTrip.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                      <MapPin size={14} style={{ display: 'inline', marginRight: '4px' }} /> {nextTrip.destination}
                    </p>
                  </div>
                  <span style={{ fontWeight: '700', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Ref: {nextTrip.id}
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', background: 'var(--bg-main)', padding: '1.25rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700' }}>DEPARTURE</span>
                    <div style={{ fontWeight: '700' }}>{nextTrip.startDate}</div>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700' }}>RETURN</span>
                    <div style={{ fontWeight: '700' }}>{nextTrip.endDate}</div>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700' }}>TRAVELERS</span>
                    <div style={{ fontWeight: '700' }}>{nextTrip.travelers} Guests</div>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700' }}>HOTEL PARTNER</span>
                    <div style={{ fontWeight: '700', fontSize: '0.85rem' }}>{nextTrip.hotel}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Link to="/my-trips">
                    <Button variant="primary" size="md" icon={ArrowRight} iconPosition="right">
                      View Full Booking Details
                    </Button>
                  </Link>
                  <span style={{ fontSize: '0.85rem', color: 'var(--success)', fontWeight: '600' }}>
                    ✓ 100% Synced to mobile pass
                  </span>
                </div>
              </div>
            ) : (
              <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                <p>No upcoming trips scheduled.</p>
                <Link to="/planner">
                  <Button variant="primary" style={{ marginTop: '1rem' }}>Plan an Adventure</Button>
                </Link>
              </div>
            )}

            {/* Recommended Escapes */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1.35rem' }}>Recommended For Your Style</h3>
                <Link to="/destinations" style={{ fontSize: '0.9rem', color: 'var(--primary-700)', fontWeight: '700' }}>
                  View All
                </Link>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
                {recommendedDestinations.map((d) => (
                  <DestinationCard key={d.id} destination={d} />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Quick Action Tiles & Activity */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Quick Actions Card */}
            <div className="card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '1.25rem' }}>Quick Shortcuts</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <Link to="/my-trips" className="btn btn-outline btn-md" style={{ justifyContent: 'flex-start' }}>
                  <Calendar size={18} /> Manage All Bookings
                </Link>
                <Link to="/wishlist" className="btn btn-outline btn-md" style={{ justifyContent: 'flex-start' }}>
                  <Heart size={18} /> Saved Wishlist ({wishlist.length})
                </Link>
                <Link to="/reviews" className="btn btn-outline btn-md" style={{ justifyContent: 'flex-start' }}>
                  <Sparkles size={18} /> Community Reviews
                </Link>
                <Link to="/profile" className="btn btn-outline btn-md" style={{ justifyContent: 'flex-start' }}>
                  <Plane size={18} /> Passport & Preferences
                </Link>
              </div>
            </div>

            {/* Loyalty Tier Progress */}
            <div className="card" style={{ padding: '1.75rem', background: 'linear-gradient(135deg, #f0fdfa 0%, #ffffff 100%)', borderColor: 'var(--primary-200)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <Award size={20} color="var(--primary-700)" />
                <h4 style={{ fontSize: '1.1rem', color: 'var(--primary-900)' }}>TripSync Gold Rewards</h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.5' }}>
                You are only 150 points away from Platinum status and complimentary airport lounge vouchers!
              </p>
              <div style={{ width: '100%', height: '8px', background: 'var(--primary-100)', borderRadius: 'var(--radius-pill)', overflow: 'hidden' }}>
                <div style={{ width: '85%', height: '100%', background: 'var(--primary-gradient)', borderRadius: 'var(--radius-pill)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
