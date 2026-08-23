import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Mail,
  Send,
  CheckCircle2,
  MapPin,
  Phone,
  Globe,
} from 'lucide-react';
import Button from './Button';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand & Mission Column */}
          <div className="footer-brand">
            <Link to="/" className="brand-logo">
              <div className="brand-icon-wrapper">
                <Compass size={22} strokeWidth={2.5} />
              </div>
              <span style={{ color: '#ffffff' }}>Trip<span style={{ color: 'var(--primary-400)' }}>Sync</span></span>
            </Link>
            <p className="footer-tagline">
              "Discover India, Your Way."<br />
              TripSync is India’s premier travel & tourism platform, connecting travelers with handpicked Indian destinations, smart day-by-day itineraries, and verified local experiences across the nation.
            </p>
            <div className="footer-socials">
              <a href="#instagram" className="social-icon-link" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#twitter" className="social-icon-link" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#youtube" className="social-icon-link" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><polygon points="10 15 15 12 10 9 10 15"/></svg>
              </a>
              <a href="#linkedin" className="social-icon-link" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="footer-title">Explore India</h4>
            <ul className="footer-links">
              <li>
                <Link to="/destinations" className="footer-link">All Indian Destinations</Link>
              </li>
              <li>
                <Link to="/packages" className="footer-link">Curated Tour Packages</Link>
              </li>
              <li>
                <Link to="/planner" className="footer-link">Smart Trip Planner (INR)</Link>
              </li>
              <li>
                <Link to="/reviews" className="footer-link">Traveler Reviews & Stories</Link>
              </li>
              <li>
                <Link to="/wishlist" className="footer-link">Saved Wishlist</Link>
              </li>
            </ul>
          </div>

          {/* Travel Regions */}
          <div>
            <h4 className="footer-title">Regions of India</h4>
            <ul className="footer-links">
              <li>
                <Link to="/destinations?region=North+India" className="footer-link">North India (Himalayas)</Link>
              </li>
              <li>
                <Link to="/destinations?region=South+India" className="footer-link">South India (Backwaters & Ghats)</Link>
              </li>
              <li>
                <Link to="/destinations?region=West+India" className="footer-link">West India (Goa & Rajasthan)</Link>
              </li>
              <li>
                <Link to="/destinations?region=Northeast+India" className="footer-link">Northeast India (Seven Sisters)</Link>
              </li>
              <li>
                <Link to="/destinations?region=Central+India" className="footer-link">Central India (Heritage & Wildlife)</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="footer-title">Incredible India Insider</h4>
            <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginBottom: '1rem', lineHeight: '1.5' }}>
              Subscribe to get secret seasonal itineraries, monsoon getaways, and exclusive festival package deals across India.
            </p>
            {subscribed ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-400)', fontSize: '0.875rem', padding: '0.75rem 0' }}>
                <CheckCircle2 size={18} />
                <span>Namaste! You're subscribed to TripSync India.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="footer-newsletter">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="newsletter-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="newsletter-btn" aria-label="Subscribe">
                  <Send size={16} />
                </button>
              </form>
            )}
            <div style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem', color: '#94a3b8' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={14} color="var(--primary-400)" />
                <span>TripSync HQ, Bangalore & New Delhi, India</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={14} color="var(--primary-400)" />
                <span>+91 (080) 4567-8900</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div>
            &copy; {new Date().getFullYear()} TripSync India Travel Technologies Pvt. Ltd. All rights reserved.
          </div>
          <div className="footer-legal">
            <span style={{ color: 'var(--primary-400)', fontWeight: '600' }}>Incredible India Partner</span>
            <span>•</span>
            <a href="#privacy" style={{ color: 'inherit' }}>Privacy Policy</a>
            <span>•</span>
            <a href="#terms" style={{ color: 'inherit' }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
