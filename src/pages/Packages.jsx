import React, { useState, useEffect } from 'react';
import { Search, Clock, Users, IndianRupee, RotateCcw, Package as PackageIcon, CheckCircle2 } from 'lucide-react';
import { travelApi } from '../services/api';
import PackageCard from '../components/PackageCard';
import Button from '../components/Button';
import Loading from '../components/Loading';

export const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('all');
  const [maxPrice, setMaxPrice] = useState(50000);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        const data = await travelApi.getPackages();
        setPackages(data);
      } catch (err) {
        console.error('Failed to load Indian packages:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  const filteredPackages = packages.filter((pkg) => {
    const matchesSearch =
      !searchTerm.trim() ||
      pkg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.destinationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (pkg.description && pkg.description.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesPrice = pkg.price <= maxPrice;

    let matchesDuration = true;
    if (selectedDuration === 'short') matchesDuration = pkg.durationDays <= 5;
    if (selectedDuration === 'week') matchesDuration = pkg.durationDays >= 6 && pkg.durationDays <= 7;
    if (selectedDuration === 'long') matchesDuration = pkg.durationDays >= 8;

    return matchesSearch && matchesPrice && matchesDuration;
  });

  const handleReset = () => {
    setSearchTerm('');
    setSelectedDuration('all');
    setMaxPrice(50000);
  };

  return (
    <div className="packages-page">
      {/* Header Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '3.5rem 0 3rem' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '780px' }}>
          <span className="section-badge" style={{ background: 'rgba(20, 184, 166, 0.2)', color: 'var(--primary-300)' }}>
            All-Inclusive Indian Itineraries
          </span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', color: '#ffffff', marginBottom: '1rem' }}>
            Curated Indian Travel Packages
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.05rem', lineHeight: '1.6' }}>
            Expertly crafted multi-day tour packages with handpicked accommodations, private transport, guided excursions, and transparent INR (₹) rates.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <div style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-light)', position: 'sticky', top: 'var(--navbar-height)', zIndex: 100, boxShadow: 'var(--shadow-xs)' }}>
        <div className="container" style={{ padding: '1.25rem 1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', alignItems: 'center' }}>
            <div className="input-with-icon">
              <Search className="input-icon" size={18} />
              <input
                type="text"
                placeholder="Search Indian tours (e.g. Manali, Rajasthan, Kerala)..."
                className="form-control"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div>
              <select
                className="form-control"
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
              >
                <option value="all">Any Duration</option>
                <option value="short">Short Getaway (≤ 5 Days)</option>
                <option value="week">1 Week (6 - 7 Days)</option>
                <option value="long">Extended Journey (8+ Days)</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', whiteSpace: 'nowrap' }}>
                Max Price: <strong>₹{maxPrice.toLocaleString('en-IN')}</strong>
              </span>
              <input
                type="range"
                min="10000"
                max="50000"
                step="2500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{ accentColor: 'var(--primary-600)', width: '100%', cursor: 'pointer' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              {(searchTerm || selectedDuration !== 'all' || maxPrice < 50000) && (
                <Button variant="ghost" size="sm" onClick={handleReset} icon={RotateCcw}>
                  Reset Filters
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Package Grid */}
      <section className="section-padding container">
        <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.5rem' }}>Available Tour Packages in India ({filteredPackages.length})</h2>
        </div>

        {loading ? (
          <Loading text="Loading Indian tour packages..." />
        ) : filteredPackages.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}>
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <PackageIcon size={32} />
            </div>
            <h3 className="empty-state-title">No Indian Packages Found</h3>
            <p className="empty-state-desc">
              Try adjusting your search criteria or price budget in INR to see more available tour packages.
            </p>
            <Button variant="primary" onClick={handleReset}>
              Reset Filters
            </Button>
          </div>
        )}
      </section>

      {/* Package Guarantee Banner */}
      <section style={{ backgroundColor: '#ffffff', borderTop: '1px solid var(--border-light)', padding: '4rem 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--primary-100)', color: 'var(--primary-800)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>Zero Hidden Surcharges (INR)</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                All package prices include GST, state permits, and designated activities up front.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--accent-100)', color: 'var(--coral-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Users size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>Small Group or Private</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Intimate tour sizes (max 4-8 travelers) ensuring personalized attention and authentic local culture.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--success-bg)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Clock size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>Flexible Rescheduling</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Change your Indian travel dates up to 15 days prior to departure without penalties.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Packages;
