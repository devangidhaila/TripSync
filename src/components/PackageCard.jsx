import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import Button from './Button';

export const PackageCard = ({ pkg }) => {
  const formattedPrice = (pkg.price || 0).toLocaleString('en-IN');
  const formattedOriginalPrice = pkg.originalPrice ? pkg.originalPrice.toLocaleString('en-IN') : null;

  return (
    <div className="pkg-card">
      <Link to={`/packages/${pkg.id}`} className="pkg-media" aria-label={pkg.title}>
        <img src={pkg.image} alt={pkg.title} className="pkg-img" loading="lazy" />
        {pkg.badge && (
          <div className="pkg-badge-wrapper">
            <span className="badge badge-accent">
              <Sparkles size={12} /> {pkg.badge}
            </span>
          </div>
        )}
      </Link>

      <div className="pkg-body">
        <div className="pkg-meta-row">
          <div className="pkg-meta-item">
            <Clock size={14} color="var(--primary-600)" />
            <span>{pkg.durationDays}D / {pkg.durationNights}N</span>
          </div>
          <span>•</span>
          <div className="pkg-meta-item">
            <Users size={14} color="var(--primary-600)" />
            <span>{pkg.groupSize}</span>
          </div>
        </div>

        <Link to={`/packages/${pkg.id}`}>
          <h3 className="pkg-title">{pkg.title}</h3>
        </Link>

        {pkg.inclusions && pkg.inclusions.length > 0 && (
          <ul className="pkg-inclusions-list">
            {pkg.inclusions.slice(0, 3).map((item, index) => (
              <li key={index} className="pkg-inclusion-item">
                <CheckCircle2 size={14} color="var(--success)" style={{ flexShrink: 0 }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="pkg-footer">
          <div className="pkg-price-group">
            {formattedOriginalPrice && (
              <span className="pkg-price-original">₹{formattedOriginalPrice}</span>
            )}
            <div>
              <span className="pkg-price-current">₹{formattedPrice}</span>
              <span className="pkg-price-unit"> / person</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Link to={`/packages/${pkg.id}`}>
              <Button variant="outline" size="sm">
                Details
              </Button>
            </Link>
            <Link to={`/booking?packageId=${pkg.id}`}>
              <Button variant="primary" size="sm" icon={ArrowRight} iconPosition="right">
                Book
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;
