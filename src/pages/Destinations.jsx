import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  RotateCcw,
  SlidersHorizontal,
  Compass,
  Footprints,
  Trees,
  Palmtree,
  Landmark,
  Sparkles,
  Binoculars,
  Utensils,
  ShoppingBag,
  Users,
  Heart,
  Mountain,
  Sun,
  Filter,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { travelApi } from '../services/api';
import { CATEGORIES, REGIONS, SEASONS } from '../services/mockData';
import DestinationCard from '../components/DestinationCard';
import Button from '../components/Button';
import Loading from '../components/Loading';

export const Destinations = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialRegion = searchParams.get('region') || 'all';
  const initialSearch = searchParams.get('search') || '';
  const initialBudget = Number(searchParams.get('budget')) || 50000;

  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedRegion, setSelectedRegion] = useState(initialRegion);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSeason, setSelectedSeason] = useState('All Seasons');
  const [maxBudget, setMaxBudget] = useState(initialBudget);
  const [sortBy, setSortBy] = useState('popular');
  const [showMobileFilterModal, setShowMobileFilterModal] = useState(false);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        setLoading(true);
        const data = await travelApi.getDestinations();
        setDestinations(data);
      } catch (err) {
        console.error('Failed to load Indian destinations:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDestinations();
  }, []);

  // Filter Logic - Strictly India
  const filteredDestinations = destinations.filter((dest) => {
    // 1. Enforce country is India
    if (dest.country !== 'India') return false;

    // 2. Region filter
    const matchesRegion =
      selectedRegion === 'all' ||
      selectedRegion === 'All Regions' ||
      (dest.region && dest.region.toLowerCase() === selectedRegion.toLowerCase());

    // 3. Category filter
    const matchesCategory =
      selectedCategory === 'all' ||
      selectedCategory === 'All Categories' ||
      (dest.category && dest.category.toLowerCase() === selectedCategory.toLowerCase());

    // 4. Season filter
    const matchesSeason =
      selectedSeason === 'All Seasons' ||
      (dest.season && (dest.season.toLowerCase() === selectedSeason.toLowerCase() || dest.season.toLowerCase() === 'all seasons'));

    // 5. Budget filter in INR
    const matchesBudget =
      (dest.estimatedBudget || dest.priceFrom || 0) <= maxBudget;

    // 6. Search across name, city, state, category, tagline, description, tags, attractions, activities
    const q = searchTerm.trim().toLowerCase();
    const queryTokens = q.split(/\s+/).filter(Boolean);

    let matchesSearch = true;
    if (q) {
      const nameMatch = dest.name && (dest.name.toLowerCase().includes(q) || (q === 'mussorie' && dest.name.toLowerCase().includes('mussoorie')));
      const cityMatch = dest.city && dest.city.toLowerCase().includes(q);
      const stateMatch = dest.state && dest.state.toLowerCase().includes(q);
      const locationMatch = dest.location && dest.location.toLowerCase().includes(q);
      const categoryMatch = dest.category && dest.category.toLowerCase().includes(q);
      const taglineMatch = dest.tagline && dest.tagline.toLowerCase().includes(q);
      const descMatch = dest.description && dest.description.toLowerCase().includes(q);
      const tagMatch = dest.tags && dest.tags.some((t) => t.toLowerCase().includes(q));
      const hiddenMatch = (q.includes('hidden') || q.includes('offbeat')) && dest.hiddenGem;
      
      const attractionMatch =
        (dest.attractions && dest.attractions.some((a) => typeof a === 'string' ? a.toLowerCase().includes(q) : a.name && a.name.toLowerCase().includes(q))) ||
        (dest.popularAttractions && dest.popularAttractions.some((a) => 
          (a.name && a.name.toLowerCase().includes(q)) || 
          (a.category && a.category.toLowerCase().includes(q)) ||
          (a.description && a.description.toLowerCase().includes(q))
        ));

      const activityMatch =
        dest.activities && dest.activities.some((act) => act.title.toLowerCase().includes(q) || act.tag.toLowerCase().includes(q));

      // Multi-word matching (e.g. "waterfalls near Mussoorie", "Uttarakhand hill stations")
      const multiTokenMatch = queryTokens.length > 1 && queryTokens.every((token) => {
        const inName = dest.name && (dest.name.toLowerCase().includes(token) || (token === 'mussorie' && dest.name.toLowerCase().includes('mussoorie')));
        const inState = dest.state && dest.state.toLowerCase().includes(token);
        const inCat = dest.category && dest.category.toLowerCase().includes(token);
        const inTag = dest.tags && dest.tags.some((t) => t.toLowerCase().includes(token));
        const inDesc = dest.description && dest.description.toLowerCase().includes(token);
        const inAttrs = dest.popularAttractions && dest.popularAttractions.some((a) => (a.name && a.name.toLowerCase().includes(token)) || (a.category && a.category.toLowerCase().includes(token)));
        return inName || inState || inCat || inTag || inDesc || inAttrs;
      });

      matchesSearch = nameMatch || cityMatch || stateMatch || locationMatch || categoryMatch || taglineMatch || descMatch || tagMatch || hiddenMatch || attractionMatch || activityMatch || multiTokenMatch;
    }

    return matchesRegion && matchesCategory && matchesSeason && matchesBudget && matchesSearch;
  });

  // Sort Logic
  const sortedDestinations = [...filteredDestinations].sort((a, b) => {
    if (sortBy === 'price-low') return (a.estimatedBudget || a.priceFrom) - (b.estimatedBudget || b.priceFrom);
    if (sortBy === 'price-high') return (b.estimatedBudget || b.priceFrom) - (a.estimatedBudget || a.priceFrom);
    if (sortBy === 'rating') return b.rating - a.rating;
    return b.reviewsCount - a.reviewsCount; // popular
  });

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedRegion('all');
    setSelectedCategory('all');
    setSelectedSeason('All Seasons');
    setMaxBudget(50000);
    setSortBy('popular');
    setSearchParams({});
  };

  const categoryIcons = {
    all: Compass,
    'Hill Station': Mountain,
    Adventure: Footprints,
    Nature: Trees,
    Beach: Palmtree,
    Historical: Landmark,
    Spiritual: Sparkles,
    Wildlife: Binoculars,
    Food: Utensils,
    Shopping: ShoppingBag,
    Family: Users,
    Romantic: Heart,
    Backpacking: Mountain,
  };

  const quickSearchTags = ['Mussoorie', 'Manali', 'Uttarakhand', 'Goa', 'Jaipur', 'Nainital', 'Rishikesh', 'Auli', 'Landour', 'Hidden Gems'];

  return (
    <div className="destinations-page">
      {/* Header Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '3.5rem 0 3rem' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '780px' }}>
          <span className="section-badge" style={{ background: 'rgba(20, 184, 166, 0.2)', color: 'var(--primary-300)' }}>
            Discover Incredible India
          </span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', color: '#ffffff', marginBottom: '0.75rem' }}>
            Indian Destinations Catalog
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.05rem', lineHeight: '1.6' }}>
            Filter across North, South, East, West, Northeast & Central India. Search by state, city, adventure activities, spiritual ghats, or budget.
          </p>

          {/* Quick Search Chips */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            {quickSearchTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSearchTerm(tag)}
                style={{
                  background: searchTerm.toLowerCase() === tag.toLowerCase() ? 'var(--primary-500)' : 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#ffffff',
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Catalog Layout */}
      <div className="container section-padding" style={{ paddingTop: '2.5rem' }}>
        {/* Top Control Strip */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          {/* Live Search Input */}
          <div className="input-with-icon" style={{ flex: '1 1 320px', maxWidth: '480px' }}>
            <Search className="input-icon" size={18} />
            <input
              type="text"
              placeholder="Search destination, city, state, activity (e.g. Manali, Rafting)..."
              className="form-control"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {/* Sort Option Dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                Sort By:
              </span>
              <select
                className="form-control"
                style={{ width: 'auto', padding: '0.5rem 1rem' }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Budget: Low to High (₹)</option>
                <option value="price-high">Budget: High to Low (₹)</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2.5rem', alignItems: 'start' }}>
          {/* Desktop Filter Panel */}
          <div className="card" style={{ padding: '1.75rem', position: 'sticky', top: 'calc(var(--navbar-height) + 1.5rem)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700', fontSize: '1.1rem' }}>
                <SlidersHorizontal size={18} color="var(--primary-600)" />
                <span>Filters (India)</span>
              </div>
              <button
                type="button"
                onClick={handleResetFilters}
                style={{ background: 'none', border: 'none', color: 'var(--primary-700)', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            {/* 1. Indian Region Filter */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-label" style={{ fontSize: '0.9rem', marginBottom: '0.75rem', display: 'block' }}>
                Region of India
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {REGIONS.map((reg) => {
                  const isSelected = selectedRegion === reg || (reg === 'All Regions' && selectedRegion === 'all');
                  return (
                    <button
                      key={reg}
                      type="button"
                      onClick={() => setSelectedRegion(reg === 'All Regions' ? 'all' : reg)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.5rem 0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '1px solid var(--primary-500)' : '1px solid transparent',
                        backgroundColor: isSelected ? 'var(--primary-50)' : 'transparent',
                        color: isSelected ? 'var(--primary-800)' : 'var(--text-secondary)',
                        fontWeight: isSelected ? '700' : '500',
                        fontSize: '0.875rem',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <MapPin size={14} color={isSelected ? 'var(--primary-700)' : 'var(--text-muted)'} />
                        <span>{reg}</span>
                      </div>
                      {isSelected && <CheckCircle2 size={14} color="var(--primary-600)" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Travel Category Filter */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-label" style={{ fontSize: '0.9rem', marginBottom: '0.75rem', display: 'block' }}>
                Travel Type / Category
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {CATEGORIES.map((cat) => {
                  const IconComp = categoryIcons[cat.id] || Compass;
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.5rem 0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '1px solid var(--primary-500)' : '1px solid transparent',
                        backgroundColor: isSelected ? 'var(--primary-50)' : 'transparent',
                        color: isSelected ? 'var(--primary-800)' : 'var(--text-secondary)',
                        fontWeight: isSelected ? '700' : '500',
                        fontSize: '0.875rem',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <IconComp size={15} color={isSelected ? 'var(--primary-700)' : 'var(--text-muted)'} />
                        <span>{cat.name}</span>
                      </div>
                      {isSelected && <CheckCircle2 size={14} color="var(--primary-600)" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Season Filter */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-label" style={{ fontSize: '0.9rem', marginBottom: '0.75rem', display: 'block' }}>
                Travel Season
              </label>
              <select
                className="form-control"
                value={selectedSeason}
                onChange={(e) => setSelectedSeason(e.target.value)}
              >
                {SEASONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Budget Range Slider in INR */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <label className="form-label" style={{ fontSize: '0.9rem', marginBottom: 0 }}>
                  Max Estimated Budget
                </label>
                <span style={{ fontWeight: '800', color: 'var(--primary-800)', fontSize: '1rem' }}>
                  ₹{maxBudget.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="5000"
                max="60000"
                step="2500"
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                style={{ accentColor: 'var(--primary-600)', width: '100%', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                <span>₹5,000</span>
                <span>₹30,000</span>
                <span>₹60,000+</span>
              </div>
            </div>
          </div>

          {/* Right Column: Destination Grid */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.35rem' }}>
                Showing {sortedDestinations.length} Destinations in India
              </h2>
            </div>

            {loading ? (
              <Loading text="Filtering Indian destinations..." />
            ) : sortedDestinations.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {sortedDestinations.map((destination) => (
                  <DestinationCard key={destination.id} destination={destination} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <Compass size={32} />
                </div>
                <h3 className="empty-state-title">No Indian Destinations Found</h3>
                <p className="empty-state-desc">
                  We couldn't find any Indian destinations matching your active filters. TripSync is an India-only platform—try searching for "Manali", "Goa", "Jaipur", "Kerala", "Uttarakhand" or resetting your filters.
                </p>
                <Button variant="primary" onClick={handleResetFilters} icon={RotateCcw}>
                  Reset All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Destinations;
