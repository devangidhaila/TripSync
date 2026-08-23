import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  MapPin,
  Calendar,
  IndianRupee,
  Search,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Star,
  Quote,
  Clock,
  CalendarDays,
  CreditCard,
  HeartHandshake,
  MessageSquareHeart,
  Mountain,
  Trees,
  Palmtree,
  Landmark,
} from 'lucide-react';
import { travelApi } from '../services/api';
import DestinationCard from '../components/DestinationCard';
import PackageCard from '../components/PackageCard';
import Button from '../components/Button';
import Loading from '../components/Loading';

export const Home = () => {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [packages, setPackages] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search Bar State
  const [searchDestination, setSearchDestination] = useState('');
  const [searchDate, setSearchDate] = useState('');
  const [searchBudget, setSearchBudget] = useState('all');

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        setLoading(true);
        const [dests, pkgs, revs] = await Promise.all([
          travelApi.getDestinations(),
          travelApi.getPackages(),
          travelApi.getReviews(),
        ]);
        setDestinations(dests);
        setPackages(pkgs);
        setReviews(revs);
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (searchDestination.trim()) queryParams.set('search', searchDestination.trim());
    if (searchBudget && searchBudget !== 'all') queryParams.set('budget', searchBudget);
    navigate(`/destinations?${queryParams.toString()}`);
  };

  const regionsList = [
    { name: 'North India', desc: 'Snow peaks, Rohtang & holy Ganga ghats', icon: Mountain, link: '/destinations?region=North+India', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80' },
    { name: 'South India', desc: 'Backwaters, misty tea hills & ancient Dravidian temples', icon: Trees, link: '/destinations?region=South+India', image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80' },
    { name: 'West India', desc: 'Sun-drenched Goa beaches & royal desert palaces', icon: Palmtree, link: '/destinations?region=West+India', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80' },
    { name: 'Northeast India', desc: 'Living root bridges, one-horned rhinos & clouds', icon: Landmark, link: '/destinations?region=Northeast+India', image: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=600&q=80' },
  ];

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={16} color="#f59e0b" />
            <span>Discover India, Your Way • Smart Tourism Platform</span>
          </div>

          <h1 className="hero-title">
            Explore Incredible India.<br />
            <span className="text-gradient" style={{ filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.3))' }}>
              Plan Your Perfect Getaway.
            </span>
          </h1>

          <p className="hero-description">
            From the snow-crowned Himalayas to the serene backwaters of Kerala and golden sands of Goa. Plan smarter, synchronize itineraries, and book verified Indian tours.
          </p>

          {/* Hero Action Buttons */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <Link to="/destinations">
              <Button variant="primary" size="lg" icon={Compass}>
                Explore Indian Destinations
              </Button>
            </Link>
            <Link to="/planner">
              <Button variant="accent" size="lg" icon={CalendarDays}>
                Smart Trip Planner
              </Button>
            </Link>
          </div>

          {/* Floating Search Interface */}
          <form className="hero-search-container" onSubmit={handleHeroSearch}>
            <div className="search-field">
              <MapPin className="search-field-icon" size={22} />
              <div className="search-field-content">
                <label className="search-field-label">Indian Destination</label>
                <input
                  type="text"
                  placeholder="Where to? (e.g. Manali, Goa, Jaipur, Rishikesh, Kerala)"
                  className="search-field-input"
                  value={searchDestination}
                  onChange={(e) => setSearchDestination(e.target.value)}
                />
              </div>
            </div>

            <div className="search-field">
              <Calendar className="search-field-icon" size={22} />
              <div className="search-field-content">
                <label className="search-field-label">Travel Date</label>
                <input
                  type="date"
                  className="search-field-input"
                  value={searchDate}
                  onChange={(e) => setSearchDate(e.target.value)}
                />
              </div>
            </div>

            <div className="search-field">
              <IndianRupee className="search-field-icon" size={22} />
              <div className="search-field-content">
                <label className="search-field-label">Budget Tier (INR)</label>
                <select
                  className="search-field-select"
                  value={searchBudget}
                  onChange={(e) => setSearchBudget(e.target.value)}
                >
                  <option value="all">Any Budget Tier</option>
                  <option value="10000">Under ₹10,000 (Budget)</option>
                  <option value="25000">₹10,000 - ₹25,000 (Moderate)</option>
                  <option value="50000">₹25,000 - ₹50,000 (Premium)</option>
                  <option value="100000">₹50,000+ Luxury & Heritage</option>
                </select>
              </div>
            </div>

            <Button type="submit" variant="accent" size="lg" icon={Search}>
              Search Escapes
            </Button>
          </form>
        </div>
      </section>

      {/* 2. Popular Indian Destinations */}
      <section className="section-padding container">
        <div className="section-header">
          <span className="section-badge">Top Indian Getaways</span>
          <h2 className="section-title">Popular Destinations in India</h2>
          <p className="section-subtitle">
            Hand-curated journeys across tropical Arabian sea beaches, majestic Rajput forts, high-altitude Himalayan passes, and spiritual riverfronts.
          </p>
        </div>

        {loading ? (
          <Loading text="Loading popular Indian destinations..." />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {destinations.slice(0, 6).map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/destinations">
            <Button variant="outline" size="lg" icon={ArrowRight} iconPosition="right">
              Explore All {destinations.length} Indian Destinations
            </Button>
          </Link>
        </div>
      </section>

      {/* 3. Explore India by Region */}
      <section style={{ backgroundColor: 'var(--primary-50)', padding: '5rem 0', borderTop: '1px solid var(--primary-100)', borderBottom: '1px solid var(--primary-100)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Incredible India</span>
            <h2 className="section-title">Explore India by Region</h2>
            <p className="section-subtitle">
              From the snowy peaks of Kashmir and Himachal to the sun-soaked coasts of Goa and Kerala.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {regionsList.map((reg) => {
              const IconComponent = reg.icon;
              return (
                <Link
                  key={reg.name}
                  to={reg.link}
                  className="card"
                  style={{
                    overflow: 'hidden',
                    textDecoration: 'none',
                    color: 'inherit',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                >
                  <div style={{ height: '160px', position: 'relative' }}>
                    <img src={reg.image} alt={reg.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)' }} />
                    <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <IconComponent size={20} color="var(--primary-300)" />
                      <h3 style={{ fontSize: '1.25rem', color: '#ffffff', margin: 0 }}>{reg.name}</h3>
                    </div>
                  </div>
                  <div style={{ padding: '1.25rem' }}>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>{reg.desc}</p>
                    <span style={{ color: 'var(--primary-700)', fontWeight: '700', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      View Destinations <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Travel Packages */}
      <section style={{ backgroundColor: '#ffffff', padding: '5rem 0', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-badge">All-Inclusive Indian Tours</span>
            <h2 className="section-title">Featured Travel Packages</h2>
            <p className="section-subtitle">
              Comprehensive multi-day tours with luxury heritage havelis, Himalayan mountain chalets, private transportation, and verified expert guides.
            </p>
          </div>

          {loading ? (
            <Loading text="Loading packages..." />
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}>
              {packages.slice(0, 3).map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/packages">
              <Button variant="primary" size="lg" icon={ArrowRight} iconPosition="right">
                Explore All Tour Packages in India
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Why Choose TripSync */}
      <section className="section-padding container">
        <div className="section-header">
          <span className="section-badge">The TripSync Difference</span>
          <h2 className="section-title">Why Choose TripSync India</h2>
          <p className="section-subtitle">
            We simplify travel across India with four core pillars built for seamless domestic discovery.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
          {/* Card 1: Smart Trip Planning */}
          <div className="card" style={{ padding: '2.25rem 1.75rem', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--primary-100)', color: 'var(--primary-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <Sparkles size={28} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Smart Trip Planning</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.55' }}>
              Build personalized day-by-day itineraries across Indian destinations with accurate INR budget estimates and synchronized timelines.
            </p>
          </div>

          {/* Card 2: Easy UPI & NetBanking Booking */}
          <div className="card" style={{ padding: '2.25rem 1.75rem', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--accent-100)', color: 'var(--coral-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <CreditCard size={28} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Seamless Indian Payments</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.55' }}>
              Lock in verified resort accommodations, private chauffeurs, and guided excursions with UPI (GPay/PhonePe), NetBanking, and Cards.
            </p>
          </div>

          {/* Card 3: Personalised Indian Experiences */}
          <div className="card" style={{ padding: '2.25rem 1.75rem', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--info-bg)', color: 'var(--info)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <HeartHandshake size={28} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Curated Local Culture</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.55' }}>
              Tailor your vacation around your travel style—from serene Kerala backwaters and holy Ganga aartis to high-altitude Himalayan treks.
            </p>
          </div>

          {/* Card 4: Verified Traveler Reviews */}
          <div className="card" style={{ padding: '2.25rem 1.75rem', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--success-bg)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <MessageSquareHeart size={28} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Verified Reviews</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.55' }}>
              Read genuine, unfiltered ratings and tips from our active community of fellow Indian travelers before you set off.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Smart Trip Planner CTA */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '5.5rem 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3.5rem', alignItems: 'center' }}>
          <div>
            <span className="section-badge" style={{ backgroundColor: 'rgba(20, 184, 166, 0.2)', color: 'var(--primary-300)' }}>
              Interactive Engine
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', color: '#ffffff', marginBottom: '1.25rem', lineHeight: '1.2' }}>
              Take Control with the Smart Trip Planner
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.6' }}>
              Assemble custom days, assign Indian activities with time slots, monitor real-time INR cost estimations, and sync your entire party in one place.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <CheckCircle2 size={20} color="var(--primary-400)" />
                <span style={{ fontSize: '0.95rem', color: '#e2e8f0' }}>Dynamic day activity schedule with editable time slots</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <CheckCircle2 size={20} color="var(--primary-400)" />
                <span style={{ fontSize: '0.95rem', color: '#e2e8f0' }}>Live INR budget tracker with hotel, cab & activity totals</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <CheckCircle2 size={20} color="var(--primary-400)" />
                <span style={{ fontSize: '0.95rem', color: '#e2e8f0' }}>Export vouchers & share directly to your travel dashboard</span>
              </div>
            </div>
            <Link to="/planner">
              <Button variant="accent" size="lg" icon={ArrowRight} iconPosition="right">
                Open Trip Planner
              </Button>
            </Link>
          </div>

          <div style={{ position: 'relative' }}>
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(16px)',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                padding: '2rem',
                boxShadow: 'var(--shadow-xl)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '1rem' }}>
                <div>
                  <h4 style={{ color: '#ffffff', fontSize: '1.15rem' }}>Royal Rajasthan Heritage Odyssey</h4>
                  <span style={{ color: 'var(--primary-300)', fontSize: '0.85rem' }}>5 Days • 2 Travelers • ₹28,500 Est.</span>
                </div>
                <span className="badge badge-success">Synced</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ background: 'rgba(255, 255, 255, 0.06)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ background: 'var(--primary-700)', padding: '0.3rem 0.6rem', borderRadius: 'var(--radius-xs)', fontSize: '0.8rem', fontWeight: '700' }}>Day 1</div>
                  <div style={{ fontSize: '0.9rem', color: '#e2e8f0' }}>Jaipur Arrival, 200-yr Heritage Haveli Check-in & Hawa Mahal Walk</div>
                </div>
                <div style={{ background: 'rgba(255, 255, 255, 0.06)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ background: 'var(--primary-700)', padding: '0.3rem 0.6rem', borderRadius: 'var(--radius-xs)', fontSize: '0.8rem', fontWeight: '700' }}>Day 2</div>
                  <div style={{ fontSize: '0.9rem', color: '#e2e8f0' }}>Amber Fort Sheesh Mahal Jeep Tour & Nahargarh Sunset View</div>
                </div>
                <div style={{ background: 'rgba(255, 255, 255, 0.06)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ background: 'var(--primary-700)', padding: '0.3rem 0.6rem', borderRadius: 'var(--radius-xs)', fontSize: '0.8rem', fontWeight: '700' }}>Day 3</div>
                  <div style={{ fontSize: '0.9rem', color: '#e2e8f0' }}>Udaipur Lake Pichola Royal Boat Cruise & Bagore Ki Haveli Folk Dance</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Customer Reviews */}
      <section className="section-padding container">
        <div className="section-header">
          <span className="section-badge">Traveler Testimonials</span>
          <h2 className="section-title">What Our Travelers Say</h2>
          <p className="section-subtitle">
            Authentic community reviews and travel moments shared by explorers traveling across India.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {reviews.slice(0, 3).map((review) => (
            <div key={review.id} className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.2rem' }}>
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <Quote size={22} color="var(--primary-300)" />
              </div>

              <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                "{review.title}"
              </h4>

              <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1.5rem', flexGrow: 1 }}>
                {review.comment}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
                <img
                  src={review.avatar}
                  alt={review.author}
                  style={{ width: '46px', height: '46px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>{review.author}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Traveled to <strong style={{ color: 'var(--primary-700)' }}>{review.destinationName}</strong>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/reviews">
            <Button variant="outline" size="md">
              Read All Verified Indian Travel Stories
            </Button>
          </Link>
        </div>
      </section>

      {/* 8. Final Call to Action */}
      <section style={{ backgroundColor: 'var(--primary-50)', padding: '5rem 0', borderTop: '1px solid var(--primary-100)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '680px' }}>
          <span className="section-badge">Ready for Departure?</span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
            Plan Your Next Indian Getaway
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: '1.6' }}>
            Assemble your custom day-by-day itinerary or explore handpicked destinations across India with guaranteed sync.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/planner">
              <Button variant="accent" size="lg" icon={Sparkles}>
                Get Started with Trip Planner
              </Button>
            </Link>
            <Link to="/destinations">
              <Button variant="primary" size="lg" icon={Compass}>
                Explore Destinations
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
