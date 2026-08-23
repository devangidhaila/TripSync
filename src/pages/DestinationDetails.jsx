import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Star,
  Calendar,
  Clock,
  Heart,
  Share2,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CloudSun,
  Droplets,
  Wind,
  Navigation,
  Train,
  Plane,
} from 'lucide-react';
import { travelApi } from '../services/api';
import { useTrips } from '../context/TripContext';
import Button from '../components/Button';
import PackageCard from '../components/PackageCard';
import Loading from '../components/Loading';
import { evaluateWeatherAlert } from '../services/weatherAlertService';
import WeatherAlert from '../components/WeatherAlert';
import { DESTINATIONS } from '../services/mockData';

export const DestinationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleWishlist, isWishlisted } = useTrips();

  const [destination, setDestination] = useState(null);
  const [packages, setPackages] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [attractionFilter, setAttractionFilter] = useState('All');

  // Quick Sidebar Form State
  const [selectedTravelers, setSelectedTravelers] = useState(2);
  const [departureDate, setDepartureDate] = useState('2026-10-15');
  const [weatherAlert, setWeatherAlert] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const dest = await travelApi.getDestinationById(id);
        const [pkgs, revs] = await Promise.all([
          travelApi.getPackages(dest.id),
          travelApi.getReviews(dest.id),
        ]);
        setDestination(dest);
        const alert = evaluateWeatherAlert(dest.weather, dest.name);
        setWeatherAlert(alert);
        setPackages(pkgs);
        setReviews(revs);
      } catch (err) {
        console.error('Failed to load Indian destination details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) {
    return <Loading text="Loading Indian destination experience..." fullPage />;
  }

  if (!destination) {
    return (
      <div className="container section-padding" style={{ textAlign: 'center' }}>
        <h2>Destination Not Found</h2>
        <p style={{ margin: '1rem 0' }}>The destination you are looking for does not exist or is outside India.</p>
        <Link to="/destinations">
          <Button variant="primary">Back to Indian Destinations</Button>
        </Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(destination.id);
  const gallery = destination.gallery || [destination.image];
  const weatherInfo = destination.weather || {
    currentTemp: '24°C / 75°F',
    condition: 'Pleasant Indian Climate',
    humidity: '60%',
    uvIndex: '6 Moderate',
    rainfall: 'Low',
  };
  const mapInfo = destination.map || {
    coordinates: '20.5937° N, 78.9629° E',
    nearestAirport: 'Domestic Airport',
    nearestRailway: 'Central Railway Junction',
    bestTransit: 'Chauffeur Cab / Express Train',
  };

  const formattedBaseBudget = (destination.estimatedBudget || destination.priceFrom || 0).toLocaleString('en-IN');
  const totalTripEstimate = ((destination.estimatedBudget || destination.priceFrom || 0) * selectedTravelers).toLocaleString('en-IN');

  const locationTitle = destination.state
    ? `${destination.name}, ${destination.state}`
    : destination.location || `${destination.name}, India`;

  return (
    <div className="destination-details-page">
      {/* Top Breadcrumb & Share Bar */}
      <div className="details-topbar">
        <div className="container details-topbar-inner">
          <Link to="/destinations" className="back-link">
            <ArrowLeft size={16} /> Back to Indian Destinations
          </Link>
          <div className="topbar-actions">
            <button
              type="button"
              className={`wishlist-btn ${wishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(destination.id)}
              aria-label="Wishlist button"
            >
              <Heart size={18} fill={wishlisted ? '#ef4444' : 'none'} color={wishlisted ? '#ef4444' : 'currentColor'} />
              <span>{wishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}</span>
            </button>
          </div>
        </div>
      </div>

      {weatherAlert && <WeatherAlert alert={weatherAlert} />
          }
          {/* Hero Header */}
      <section className="container details-header">
        <div className="details-header-content">
          <div className="details-badge-group">
            <span className="badge badge-primary">{destination.category}</span>
            <span className="badge badge-accent">India</span>
            {destination.region && <span className="badge badge-dark">{destination.region}</span>}
          </div>

          <h1 className="details-title">{destination.name}</h1>

          <div className="details-meta-row">
            <div className="meta-item">
              <MapPin size={18} color="var(--primary-600)" />
              <span>{locationTitle}</span>
            </div>
            <span>•</span>
            <div className="meta-item">
              <Star size={18} fill="#f59e0b" color="#f59e0b" />
              <strong>{destination.rating}</strong>
              <span style={{ color: 'var(--text-muted)' }}>({destination.reviewsCount} verified traveler reviews)</span>
            </div>
            <span>•</span>
            <div className="meta-item">
              <Calendar size={18} color="var(--primary-600)" />
              <span>Best Season: <strong>{destination.season || 'All Seasons'}</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Showcase */}
      <section className="container details-gallery-section">
        <div className="details-gallery-grid">
          <div className="gallery-main-view">
            <img
              src={gallery[activeImageIndex] || destination.image}
              alt={destination.name}
              className="gallery-featured-img"
            />
          </div>
          {gallery.length > 1 && (
            <div className="gallery-thumbnails">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`gallery-thumb-btn ${activeImageIndex === idx ? 'active' : ''}`}
                  onClick={() => setActiveImageIndex(idx)}
                >
                  <img src={img} alt={`${destination.name} thumbnail`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Content Columns: Main Experience & Sticky Booking Sidebar */}
      <div className="container details-layout-grid">
        {/* Left Column: Rich Destination Content */}
        <div className="details-main-column">
          {/* 1. Overview & Highlights */}
          <section className="details-section card">
            <h2 className="section-heading">Overview & Experience</h2>
            <p className="details-text-lead">
              {destination.overview || destination.description}
            </p>

            {destination.highlights && destination.highlights.length > 0 && (
              <div style={{ marginTop: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.85rem' }}>Key Highlights</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                  {destination.highlights.map((h, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <CheckCircle2 size={18} color="var(--primary-600)" style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: '0.925rem', color: 'var(--text-secondary)' }}>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* 2. Explore Destination & Attractions Section */}
          {destination.popularAttractions && destination.popularAttractions.length > 0 && (
            <section className="details-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                  <span className="section-badge" style={{ marginBottom: '0.4rem', display: 'inline-block' }}>
                    Attractions & Sightseeing
                  </span>
                  <h2 className="section-heading" style={{ margin: 0 }}>Explore {destination.name}</h2>
                </div>

                {/* Filter Pills */}
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', maxWidth: '600px' }}>
                  {[
                    'All',
                    'Popular',
                    'Lesser Known',
                    'Hidden Gems',
                    'Nature',
                    'Adventure',
                    'Historical',
                    'Religious',
                    'Waterfall',
                    'Viewpoint',
                    'Wildlife',
                    'Food',
                    'Shopping',
                  ].map((filterName) => (
                    <button
                      key={filterName}
                      type="button"
                      onClick={() => setAttractionFilter(filterName)}
                      style={{
                        padding: '0.35rem 0.75rem',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        border: '1px solid',
                        borderColor: attractionFilter === filterName ? 'var(--primary-600)' : 'var(--border-light)',
                        background: attractionFilter === filterName ? 'var(--primary-600)' : 'var(--card-bg)',
                        color: attractionFilter === filterName ? '#ffffff' : 'var(--text-secondary)',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      {filterName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Render Filtered Attractions Grid */}
              {(() => {
                const allAttrs = destination.popularAttractions || [];
                const filtered = allAttrs.filter((att) => {
                  if (attractionFilter === 'All') return true;
                  if (attractionFilter === 'Popular') return att.popularityType === 'Popular' || !att.popularityType;
                  if (attractionFilter === 'Lesser Known') return att.popularityType === 'Lesser Known';
                  if (attractionFilter === 'Hidden Gems') return att.popularityType === 'Hidden Gem' || att.popularityType === 'Offbeat';
                  if (attractionFilter === 'Nature') return att.category === 'Nature' || att.tag?.includes('Nature') || att.tag?.includes('Forest') || att.tag?.includes('Garden');
                  if (attractionFilter === 'Adventure') return att.category === 'Adventure' || att.tag?.includes('Trek') || att.tag?.includes('Adventure');
                  if (attractionFilter === 'Historical') return att.category === 'Historical' || att.category === 'Heritage' || att.tag?.includes('Heritage');
                  if (attractionFilter === 'Religious') return att.category === 'Religious' || att.category === 'Spiritual' || att.tag?.includes('Temple') || att.tag?.includes('Shrine');
                  if (attractionFilter === 'Waterfall') return att.category === 'Waterfall' || att.tag?.includes('Waterfall') || att.tag?.includes('Cascade');
                  if (attractionFilter === 'Viewpoint') return att.category === 'Viewpoint' || att.tag?.includes('Panorama') || att.tag?.includes('Vista') || att.tag?.includes('Peak');
                  if (attractionFilter === 'Wildlife') return att.category === 'Wildlife' || att.tag?.includes('Wildlife') || att.tag?.includes('Sanctuary');
                  if (attractionFilter === 'Food') return att.category === 'Food' || att.tag?.includes('Bakery') || att.tag?.includes('Cafe');
                  if (attractionFilter === 'Shopping') return att.category === 'Shopping' || att.tag?.includes('Promenade') || att.tag?.includes('Bazaar');
                  return true;
                });

                if (attractionFilter !== 'All') {
                  return (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                      {filtered.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)', gridColumn: '1 / -1', padding: '1rem 0' }}>
                          No attractions match this filter in {destination.name}.
                        </p>
                      ) : (
                        filtered.map((att, index) => (
                          <div key={index} className="card" style={{ overflow: 'hidden', padding: 0 }}>
                            <img src={att.image} alt={att.name} style={{ width: '100%', height: '190px', objectFit: 'cover' }} />
                            <div style={{ padding: '1.25rem' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem', flexWrap: 'wrap' }}>
                                <span className="badge badge-primary" style={{ fontSize: '0.72rem' }}>
                                  {att.tag || att.category || 'Sightseeing'}
                                </span>
                                {att.popularityType && (
                                  <span
                                    className={`badge ${att.popularityType === 'Hidden Gem' || att.popularityType === 'Offbeat' ? 'badge-accent' : 'badge-dark'}`}
                                    style={{ fontSize: '0.7rem' }}
                                  >
                                    {att.popularityType === 'Hidden Gem' ? '✨ Hidden Gem' : att.popularityType}
                                  </span>
                                )}
                              </div>
                              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.45rem' }}>{att.name}</h4>
                              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '0.85rem' }}>
                                {att.description}
                              </p>
                              {(att.suggestedDuration || att.entryFee) && (
                                <div style={{ display: 'flex', gap: '0.85rem', fontSize: '0.78rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-light)', paddingTop: '0.65rem' }}>
                                  {att.suggestedDuration && <span>⏱ {att.suggestedDuration}</span>}
                                  {att.entryFee && <span>🎟 {att.entryFee}</span>}
                                </div>
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  );
                }

                // If 'All' is selected, render categorized sections:
                const popularList = allAttrs.filter((a) => a.popularityType === 'Popular' || (!a.popularityType && !a.tag?.includes('Hidden')));
                const lesserKnownList = allAttrs.filter((a) => a.popularityType === 'Lesser Known');
                const hiddenGemList = allAttrs.filter((a) => a.popularityType === 'Hidden Gem' || a.popularityType === 'Offbeat');

                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {/* 2A. Popular Places */}
                    {popularList.length > 0 && (
                      <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span>⭐</span> Popular Places in {destination.name}
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                          {popularList.map((att, index) => (
                            <div key={index} className="card" style={{ overflow: 'hidden', padding: 0 }}>
                              <img src={att.image} alt={att.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                              <div style={{ padding: '1.25rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                  <span className="badge badge-primary" style={{ fontSize: '0.72rem' }}>
                                    {att.tag || att.category || 'Popular'}
                                  </span>
                                  <span className="badge badge-dark" style={{ fontSize: '0.7rem' }}>
                                    Popular
                                  </span>
                                </div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>{att.name}</h4>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '0.75rem' }}>
                                  {att.description}
                                </p>
                                {(att.suggestedDuration || att.entryFee) && (
                                  <div style={{ display: 'flex', gap: '0.85rem', fontSize: '0.78rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-light)', paddingTop: '0.5rem' }}>
                                    {att.suggestedDuration && <span>⏱ {att.suggestedDuration}</span>}
                                    {att.entryFee && <span>🎟 {att.entryFee}</span>}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 2B. Lesser-Known Places */}
                    {lesserKnownList.length > 0 && (
                      <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span>🌿</span> Lesser-Known Places in {destination.name}
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                          {lesserKnownList.map((att, index) => (
                            <div key={index} className="card" style={{ overflow: 'hidden', padding: 0 }}>
                              <img src={att.image} alt={att.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                              <div style={{ padding: '1.25rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                  <span className="badge badge-primary" style={{ fontSize: '0.72rem' }}>
                                    {att.tag || att.category || 'Lesser Known'}
                                  </span>
                                  <span className="badge badge-dark" style={{ fontSize: '0.7rem' }}>
                                    Lesser Known
                                  </span>
                                </div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>{att.name}</h4>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '0.75rem' }}>
                                  {att.description}
                                </p>
                                {(att.suggestedDuration || att.entryFee) && (
                                  <div style={{ display: 'flex', gap: '0.85rem', fontSize: '0.78rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-light)', paddingTop: '0.5rem' }}>
                                    {att.suggestedDuration && <span>⏱ {att.suggestedDuration}</span>}
                                    {att.entryFee && <span>🎟 {att.entryFee}</span>}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 2C. Hidden Gems / Offbeat Experiences */}
                    {hiddenGemList.length > 0 && (
                      <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span>✨</span> Hidden Gems & Offbeat Experiences
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                          {hiddenGemList.map((att, index) => (
                            <div key={index} className="card" style={{ overflow: 'hidden', padding: 0, border: '1px solid rgba(20, 184, 166, 0.3)' }}>
                              <img src={att.image} alt={att.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                              <div style={{ padding: '1.25rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                  <span className="badge badge-accent" style={{ fontSize: '0.72rem', fontWeight: '700' }}>
                                    ✨ Hidden Gem
                                  </span>
                                  <span className="badge badge-dark" style={{ fontSize: '0.7rem' }}>
                                    {att.category || 'Offbeat'}
                                  </span>
                                </div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>{att.name}</h4>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '0.75rem' }}>
                                  {att.description}
                                </p>
                                {(att.suggestedDuration || att.entryFee) && (
                                  <div style={{ display: 'flex', gap: '0.85rem', fontSize: '0.78rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-light)', paddingTop: '0.5rem' }}>
                                    {att.suggestedDuration && <span>⏱ {att.suggestedDuration}</span>}
                                    {att.entryFee && <span>🎟 {att.entryFee}</span>}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </section>
          )}

          {/* Nearby Destinations & Excursions */}
          {destination.nearbyDestinations && destination.nearbyDestinations.length > 0 && (
            <section className="details-section card">
              <h2 className="section-heading" style={{ marginBottom: '0.5rem' }}>Nearby Places & Day Excursions</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                Easily accessible destinations and nearby nature areas from {destination.name}:
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {destination.nearbyDestinations.map((nearId) => {
                  const nearDest = DESTINATIONS.find((d) => d.id === nearId);
                  if (!nearDest) return null;
                  return (
                    <Link
                      key={nearId}
                      to={`/destinations/${nearDest.id}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.65rem',
                        padding: '0.6rem 1rem',
                        background: 'var(--bg-main)',
                        border: '1px solid var(--border-light)',
                        borderRadius: 'var(--radius-md)',
                        textDecoration: 'none',
                        color: 'var(--text-primary)',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <img
                        src={nearDest.image}
                        alt={nearDest.name}
                        style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ fontWeight: '700', fontSize: '0.875rem' }}>{nearDest.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{nearDest.state}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3. Recommended Activities with INR Pricing */}
          {destination.activities && destination.activities.length > 0 && (
            <section className="details-section card">
              <h2 className="section-heading">Top Curated Activities</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {destination.activities.map((act, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '1rem 1.25rem',
                      background: 'var(--bg-main)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-light)',
                      flexWrap: 'wrap',
                      gap: '1rem',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <span className="badge badge-dark" style={{ fontSize: '0.7rem' }}>{act.tag || 'Activity'}</span>
                        <h4 style={{ fontSize: '1rem', fontWeight: '700', margin: 0 }}>{act.title}</h4>
                      </div>
                      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        <span>Duration: {act.duration}</span>
                        <span>•</span>
                        <span>Difficulty: {act.difficulty}</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ fontWeight: '800', color: 'var(--primary-800)', fontSize: '1.1rem' }}>
                        ₹{(act.price || 1000).toLocaleString('en-IN')}
                      </div>
                      <Link to={`/planner?destinationId=${destination.id}`}>
                        <Button variant="outline" size="sm">
                          Add to Planner
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 4. Weather & Climate Info */}
          <section className="details-section card">
            <h2 className="section-heading">Seasonal Climate & Best Time to Visit</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <CloudSun size={24} color="var(--primary-600)" />
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Temperature</span>
                  <div style={{ fontWeight: '700' }}>{weatherInfo.currentTemp}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <Droplets size={24} color="var(--primary-600)" />
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Humidity</span>
                  <div style={{ fontWeight: '700' }}>{weatherInfo.humidity}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <Wind size={24} color="var(--primary-600)" />
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Condition</span>
                  <div style={{ fontWeight: '700' }}>{weatherInfo.condition}</div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>Ideal Travel Window:</span>
              <p style={{ fontWeight: '700', color: 'var(--primary-900)', marginTop: '0.25rem' }}>
                {destination.bestTimeToVisit || 'October to May'}
              </p>
            </div>
          </section>

          {/* 5. Indian Geography & Transit Map */}
          <section className="details-section card">
            <h2 className="section-heading">Location & Transit Hubs</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Navigation size={18} color="var(--primary-600)" />
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>GPS Coordinates</div>
                  <strong style={{ fontSize: '0.875rem' }}>{mapInfo.coordinates}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Plane size={18} color="var(--primary-600)" />
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Nearest Airport</div>
                  <strong style={{ fontSize: '0.875rem' }}>{mapInfo.nearestAirport}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Train size={18} color="var(--primary-600)" />
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Nearest Railway Hub</div>
                  <strong style={{ fontSize: '0.875rem' }}>{mapInfo.nearestRailway || 'State Railway Junction'}</strong>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Travel Packages for this Destination */}
          {packages.length > 0 && (
            <section className="details-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h2 className="section-heading" style={{ margin: 0 }}>Tour Packages for {destination.name}</h2>
                <Link to="/packages" style={{ color: 'var(--primary-700)', fontWeight: '700', fontSize: '0.9rem' }}>
                  View All
                </Link>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {packages.map((pkg) => (
                  <PackageCard key={pkg.id} pkg={pkg} />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column: Sticky Booking & Planning Card */}
        <div className="details-sidebar-column">
          <div className="card sticky-booking-card" style={{ padding: '2rem' }}>
            <div style={{ marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Estimated Base Cost</span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginTop: '0.25rem' }}>
                <span style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--primary-800)' }}>
                  ₹{formattedBaseBudget}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>/ traveler</span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Departure Date</label>
              <input
                type="date"
                className="form-control"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Travelers</label>
              <select
                className="form-control"
                value={selectedTravelers}
                onChange={(e) => setSelectedTravelers(Number(e.target.value))}
              >
                <option value={1}>1 Traveler</option>
                <option value={2}>2 Travelers</option>
                <option value={3}>3 Travelers</option>
                <option value={4}>4 Travelers</option>
              </select>
            </div>

            <div style={{ background: 'var(--primary-50)', padding: '1rem', borderRadius: 'var(--radius-md)', margin: '1.25rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--primary-900)', fontWeight: '600' }}>Estimated Total:</span>
              <strong style={{ fontSize: '1.25rem', color: 'var(--primary-800)' }}>
                ₹{totalTripEstimate}
              </strong>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Link to={`/planner?destinationId=${destination.id}`}>
                <Button variant="accent" size="lg" fullWidth icon={Sparkles}>
                  Customize in Trip Planner
                </Button>
              </Link>
              <Link to={`/booking?destinationId=${destination.id}&travelers=${selectedTravelers}&date=${departureDate}`}>
                <Button variant="primary" size="lg" fullWidth icon={ArrowRight} iconPosition="right">
                  Book Instant Package
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetails;
