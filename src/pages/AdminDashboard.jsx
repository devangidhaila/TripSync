import React, { useState } from 'react';
import {
  ShieldCheck,
  TrendingUp,
  Users,
  IndianRupee,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  MapPin,
  Lock,
} from 'lucide-react';
import { ADMIN_STATS, DESTINATIONS, REGIONS, CATEGORIES } from '../services/mockData';
import Button from '../components/Button';

export const AdminDashboard = () => {
  const [bookingsList, setBookingsList] = useState(ADMIN_STATS.recentBookings);
  const [destList, setDestList] = useState(DESTINATIONS);
  const [activeStatusFilter, setActiveStatusFilter] = useState('all');
  const [showAddDestModal, setShowAddDestModal] = useState(false);
  const [destSearchTerm, setDestSearchTerm] = useState('');
  const [destPopularityFilter, setDestPopularityFilter] = useState('all');

  // New Destination Form (Enforces India)
  const [newDestName, setNewDestName] = useState('');
  const [newDestCity, setNewDestCity] = useState('');
  const [newDestState, setNewDestState] = useState('');
  const [newDestRegion, setNewDestRegion] = useState('North India');
  const [newDestCategory, setNewDestCategory] = useState('Adventure');
  const [newDestPrice, setNewDestPrice] = useState(12000);
  const [newDestTagline, setNewDestTagline] = useState('');
  const [newDestHiddenGem, setNewDestHiddenGem] = useState(false);

  const handleStatusChange = (bookingId, newStatus) => {
    setBookingsList((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b))
    );
  };

  const handleDeleteDest = (destId) => {
    if (window.confirm('Are you sure you want to remove this Indian destination?')) {
      setDestList((prev) => prev.filter((d) => d.id !== destId));
    }
  };

  const handleAddDest = (e) => {
    e.preventDefault();
    if (!newDestName.trim() || !newDestCity.trim() || !newDestState.trim()) {
      alert('Please fill in destination name, city, and state.');
      return;
    }

    const newDest = {
      id: `dest-${Date.now()}`,
      name: newDestName.trim(),
      city: newDestCity.trim(),
      state: newDestState.trim(),
      country: 'India', // STRICTLY ENFORCED
      region: newDestRegion,
      category: newDestCategory,
      tagline: newDestTagline.trim() || `Spectacular travel destination in ${newDestState}`,
      description: `Experience the breathtaking beauty, culture, and cuisine of ${newDestName}, ${newDestState}.`,
      rating: 5.0,
      reviewsCount: 1,
      priceFrom: Number(newDestPrice),
      estimatedBudget: Number(newDestPrice),
      durationDays: 4,
      hiddenGem: newDestHiddenGem,
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
      highlights: ['Local Sightseeing', 'Cultural Tour', 'Scenic Views'],
      bestTimeToVisit: 'Year-Round',
      weather: {
        currentTemp: '24°C / 75°F',
        condition: 'Pleasant Breeze',
        humidity: '55%',
        uvIndex: '6 Moderate',
        rainfall: 'Low',
      },
      map: {
        coordinates: '28.6139° N, 77.2090° E',
        nearestAirport: 'Domestic Airport Hub',
        nearestRailway: 'State Central Junction',
        bestTransit: 'Private Cab & Train',
      },
    };

    setDestList([newDest, ...destList]);
    setShowAddDestModal(false);
    setNewDestName('');
    setNewDestCity('');
    setNewDestState('');
    setNewDestTagline('');
    setNewDestHiddenGem(false);
  };

  const filteredBookings = bookingsList.filter((b) => {
    if (activeStatusFilter === 'all') return true;
    return b.status.toLowerCase() === activeStatusFilter.toLowerCase();
  });

  return (
    <div className="admin-dashboard-page">
      {/* Header */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '3.5rem 0 3rem' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <span className="badge badge-accent" style={{ marginBottom: '0.5rem' }}>
              <ShieldCheck size={14} /> Administrator Control Center (India)
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: '#ffffff', marginBottom: '0.35rem' }}>
              TripSync Operations Portal
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
              Manage traveler reservations, domestic destination inventory, and platform revenue in INR (₹).
            </p>
          </div>

          <Button variant="primary" size="md" icon={Plus} onClick={() => setShowAddDestModal(true)}>
            Add Indian Destination
          </Button>
        </div>
      </section>

      {/* KPI Metrics in INR */}
      <div className="container" style={{ marginTop: '-2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
          <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--success-bg)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TrendingUp size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '800' }}>₹{ADMIN_STATS.totalRevenue.toLocaleString('en-IN')}</div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Gross Revenue ({ADMIN_STATS.monthlyGrowth})</span>
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--primary-100)', color: 'var(--primary-700)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Calendar size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '800' }}>{ADMIN_STATS.totalBookings}</div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Reservations</span>
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--info-bg)', color: 'var(--info)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '800' }}>{ADMIN_STATS.activeTravelers}</div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Travelers in Transit</span>
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--accent-100)', color: 'var(--coral-500)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle2 size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '800' }}>{ADMIN_STATS.satisfactionRate}</div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Customer Rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tables Container */}
      <div className="container section-padding">
        {/* Bookings Section */}
        <div style={{ marginBottom: '3.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.4rem' }}>Recent Platform Bookings</h2>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {['all', 'confirmed', 'completed'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setActiveStatusFilter(status)}
                  className={`btn btn-sm ${activeStatusFilter === status ? 'btn-primary' : 'btn-outline'}`}
                  style={{ textTransform: 'capitalize' }}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="card" style={{ overflowX: 'auto', padding: 0 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '650px' }}>
              <thead>
                <tr style={{ background: 'var(--bg-main)', borderBottom: '1px solid var(--border-light)' }}>
                  <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Booking Ref</th>
                  <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Traveler</th>
                  <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Indian Destination</th>
                  <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Amount (₹ INR)</th>
                  <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Status</th>
                  <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((b) => (
                  <tr key={b.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: '700', fontSize: '0.9rem' }}>{b.id}</td>
                    <td style={{ padding: '1rem 1.25rem', fontSize: '0.9rem' }}>{b.user}</td>
                    <td style={{ padding: '1rem 1.25rem', fontSize: '0.9rem' }}>{b.destination}</td>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: '700', fontSize: '0.9rem', color: 'var(--primary-800)' }}>
                      ₹{b.amount.toLocaleString('en-IN')}
                    </td>
                    <td style={{ padding: '1rem 1.25rem' }}>
                      <span className={`badge ${b.status === 'Confirmed' ? 'badge-success' : 'badge-primary'}`}>
                        {b.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 1.25rem' }}>
                      <select
                        className="form-control"
                        style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem', width: 'auto' }}
                        value={b.status}
                        onChange={(e) => handleStatusChange(b.id, e.target.value)}
                      >
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Indian Destinations Inventory Section */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.4rem' }}>Indian Destination Inventory ({destList.length})</h2>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Country is locked to <strong>India</strong> across all catalog operations.
              </span>
            </div>

            {/* Destination Search & Popularity Filter */}
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <input
                type="text"
                className="form-control"
                placeholder="Search destination, state..."
                value={destSearchTerm}
                onChange={(e) => setDestSearchTerm(e.target.value)}
                style={{ width: '220px', padding: '0.45rem 0.75rem', fontSize: '0.85rem' }}
              />
              <select
                className="form-control"
                value={destPopularityFilter}
                onChange={(e) => setDestPopularityFilter(e.target.value)}
                style={{ width: '160px', padding: '0.45rem 0.75rem', fontSize: '0.85rem' }}
              >
                <option value="all">All Popularity</option>
                <option value="popular">Popular Places</option>
                <option value="hidden">Hidden Gems</option>
              </select>
            </div>
          </div>

          {(() => {
            const filteredDestList = destList.filter((d) => {
              const q = destSearchTerm.trim().toLowerCase();
              const matchesSearch =
                !q ||
                (d.name && d.name.toLowerCase().includes(q)) ||
                (d.state && d.state.toLowerCase().includes(q)) ||
                (d.city && d.city.toLowerCase().includes(q)) ||
                (d.category && d.category.toLowerCase().includes(q));

              let matchesPopularity = true;
              if (destPopularityFilter === 'hidden') {
                matchesPopularity = d.hiddenGem === true;
              } else if (destPopularityFilter === 'popular') {
                matchesPopularity = d.hiddenGem !== true;
              }

              return matchesSearch && matchesPopularity;
            });

            return (
              <div className="card" style={{ overflowX: 'auto', padding: 0 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '780px' }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-main)', borderBottom: '1px solid var(--border-light)' }}>
                      <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Destination</th>
                      <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>State & City</th>
                      <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Region</th>
                      <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Category</th>
                      <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Type</th>
                      <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Base Budget (₹)</th>
                      <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Rating</th>
                      <th style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDestList.map((d) => (
                      <tr key={d.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                        <td style={{ padding: '1rem 1.25rem', fontWeight: '700', fontSize: '0.9rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <img src={d.image} alt={d.name} style={{ width: '38px', height: '38px', borderRadius: '8px', objectFit: 'cover' }} />
                            <span>{d.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: '1rem 1.25rem', fontSize: '0.875rem' }}>
                          {d.city || d.name}, {d.state || 'India'}
                        </td>
                        <td style={{ padding: '1rem 1.25rem', fontSize: '0.875rem' }}>
                          <span className="badge badge-primary">{d.region || 'India'}</span>
                        </td>
                        <td style={{ padding: '1rem 1.25rem', fontSize: '0.875rem' }}>{d.category}</td>
                        <td style={{ padding: '1rem 1.25rem', fontSize: '0.875rem' }}>
                          {d.hiddenGem ? (
                            <span className="badge badge-accent" style={{ fontSize: '0.7rem', fontWeight: '700' }}>
                              ✨ Hidden Gem
                            </span>
                          ) : (
                            <span className="badge badge-dark" style={{ fontSize: '0.7rem' }}>
                              Popular
                            </span>
                          )}
                        </td>
                        <td style={{ padding: '1rem 1.25rem', fontWeight: '700', fontSize: '0.9rem', color: 'var(--primary-800)' }}>
                          ₹{(d.estimatedBudget || d.priceFrom).toLocaleString('en-IN')}
                        </td>
                        <td style={{ padding: '1rem 1.25rem', fontSize: '0.875rem' }}>★ {d.rating}</td>
                        <td style={{ padding: '1rem 1.25rem' }}>
                          <button
                            type="button"
                            onClick={() => handleDeleteDest(d.id)}
                            style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}
                            title="Remove Destination"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Add New Destination Modal (Country Locked to India) */}
      {showAddDestModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div className="card" style={{ maxWidth: '560px', width: '100%', padding: '2.5rem', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.4rem' }}>Add New Destination to India Catalog</h3>
              <button
                type="button"
                onClick={() => setShowAddDestModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAddDest}>
              <div className="form-group">
                <label className="form-label">Destination Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Dharamshala, Kasol, Coorg, Hampi"
                  value={newDestName}
                  onChange={(e) => setNewDestName(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Dharamshala"
                    value={newDestCity}
                    onChange={(e) => setNewDestCity(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">State / UT</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Himachal Pradesh"
                    value={newDestState}
                    onChange={(e) => setNewDestState(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Country: Read-Only Locked Field */}
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span>Country</span>
                  <Lock size={13} color="var(--primary-600)" />
                  <span style={{ fontSize: '0.75rem', color: 'var(--primary-700)', fontWeight: '600' }}>(Locked to India)</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  value="India"
                  readOnly
                  disabled
                  style={{ background: 'var(--bg-main)', cursor: 'not-allowed', fontWeight: '700', color: 'var(--primary-900)' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Region</label>
                  <select
                    className="form-control"
                    value={newDestRegion}
                    onChange={(e) => setNewDestRegion(e.target.value)}
                  >
                    <option value="North India">North India</option>
                    <option value="South India">South India</option>
                    <option value="West India">West India</option>
                    <option value="East India">East India</option>
                    <option value="Northeast India">Northeast India</option>
                    <option value="Central India">Central India</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-control"
                    value={newDestCategory}
                    onChange={(e) => setNewDestCategory(e.target.value)}
                  >
                    {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Estimated Base Budget (₹ INR)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="12000"
                  value={newDestPrice}
                  onChange={(e) => setNewDestPrice(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Catchy Tagline</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Serene Tibetan monasteries & mountain trails"
                  value={newDestTagline}
                  onChange={(e) => setNewDestTagline(e.target.value)}
                />
              </div>

              <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <input
                  type="checkbox"
                  id="hiddenGemCheck"
                  checked={newDestHiddenGem}
                  onChange={(e) => setNewDestHiddenGem(e.target.checked)}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <label htmlFor="hiddenGemCheck" style={{ fontSize: '0.9rem', cursor: 'pointer', fontWeight: '600' }}>
                  Mark as Hidden Gem / Offbeat Destination ✨
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                <Button variant="ghost" type="button" onClick={() => setShowAddDestModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit" icon={Plus}>
                  Save to Indian Catalog
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
