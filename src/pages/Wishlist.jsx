import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ArrowRight, Share2, Compass, CheckCircle2 } from 'lucide-react';
import { useTrips } from '../context/TripContext';
import { DESTINATIONS } from '../services/mockData';
import DestinationCard from '../components/DestinationCard';
import Button from '../components/Button';

export const Wishlist = () => {
  const { wishlist, toggleWishlist } = useTrips();
  const [copied, setCopied] = useState(false);

  const wishlistedDestinations = DESTINATIONS.filter((d) => wishlist.includes(d.id));

  const handleShareWishlist = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="wishlist-page">
      {/* Header Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '3.5rem 0 3rem' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <span className="section-badge" style={{ background: 'rgba(20, 184, 166, 0.2)', color: 'var(--primary-300)' }}>
              Saved Escapes
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: '#ffffff', marginBottom: '0.5rem' }}>
              My Saved Wishlist ({wishlistedDestinations.length})
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '1rem' }}>
              Keep track of your dream vacation destinations and book when you are ready.
            </p>
          </div>

          {wishlistedDestinations.length > 0 && (
            <Button
              variant="outline"
              size="md"
              icon={copied ? CheckCircle2 : Share2}
              style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.4)' }}
              onClick={handleShareWishlist}
            >
              {copied ? 'Link Copied!' : 'Share Wishlist'}
            </Button>
          )}
        </div>
      </section>

      {/* Grid Content */}
      <section className="container section-padding">
        {wishlistedDestinations.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {wishlistedDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon" style={{ color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
              <Heart size={32} />
            </div>
            <h3 className="empty-state-title">Your Wishlist is Empty</h3>
            <p className="empty-state-desc">
              You haven't saved any destinations yet. Click the heart icon on any destination card to save it for later!
            </p>
            <Link to="/destinations">
              <Button variant="primary" icon={Compass}>
                Explore Destinations
              </Button>
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default Wishlist;
