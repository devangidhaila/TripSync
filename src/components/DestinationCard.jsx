import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, MapPin, ArrowRight } from 'lucide-react';
import { useTrips } from '../context/TripContext';
import Button from './Button';

export const DestinationCard = ({ destination }) => {
  const { toggleWishlist, isWishlisted } = useTrips();
  const wishlisted = isWishlisted(destination.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(destination.id);
  };

  const locationDisplay = destination.state
    ? `${destination.name}, ${destination.state}`
    : destination.location || `${destination.name}, India`;

  const budget = (destination.estimatedBudget || destination.priceFrom || 0).toLocaleString('en-IN');

  return (
    <div className="dest-card">
      <Link to={`/destinations/${destination.id}`} className="dest-card-media" aria-label={destination.name}>
        <img
          src={destination.image}
          alt={destination.name}
          className="dest-card-img"
          loading="lazy"
        />
        <div className="dest-card-overlay-top">
          <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <span className="badge badge-dark">
              <MapPin size={12} /> {destination.state || 'India'}
            </span>
            {destination.hiddenGem && (
              <span className="badge badge-accent" style={{ fontSize: '0.68rem', fontWeight: '700' }}>
                ✨ Hidden Gem
              </span>
            )}
          </div>
          <button
            type="button"
            className={`wishlist-btn ${wishlisted ? 'active' : ''}`}
            onClick={handleWishlistClick}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            title={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          >
            <Heart size={18} fill={wishlisted ? '#ef4444' : 'none'} color={wishlisted ? '#ef4444' : 'currentColor'} />
          </button>
        </div>
      </Link>

      <div className="dest-card-body">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
          <div className="dest-card-location">
            <MapPin size={13} color="var(--primary-600)" />
            <span>{locationDisplay}</span>
          </div>
          <span className="badge badge-primary" style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>
            {destination.category}
          </span>
        </div>

        <Link to={`/destinations/${destination.id}`}>
          <h3 className="dest-card-title">{destination.name}</h3>
        </Link>

        <p className="dest-card-tagline">
          {destination.tagline || destination.description}
        </p>

        <div className="dest-card-footer">
          <div className="dest-price-box">
            <span className="dest-price-label">Estimated Budget</span>
            <span className="dest-price-value">
              ₹{budget}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div className="dest-rating">
              <Star size={15} fill="#f59e0b" color="#f59e0b" />
              <span>{destination.rating}</span>
            </div>
            <Link to={`/destinations/${destination.id}`}>
              <Button variant="primary" size="sm" icon={ArrowRight} iconPosition="right">
                Details
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
