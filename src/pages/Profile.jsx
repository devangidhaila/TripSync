import React, { useState } from 'react';
import { User, Mail, Phone, Globe, Shield, Bell, CheckCircle2, Save, Sparkles, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { USER_MOCK_DATA } from '../services/mockData';
import Button from '../components/Button';

export const Profile = () => {
  const { user, updateProfile } = useAuth();
  const currentUser = user || USER_MOCK_DATA.profile;

  const [activeTab, setActiveTab] = useState('personal');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Form State
  const [name, setName] = useState(currentUser.name || 'Devendra Patel');
  const [email, setEmail] = useState(currentUser.email || 'devendra.travels@tripsync.in');
  const [phone, setPhone] = useState(currentUser.phone || '+91 98765 43210');
  const [nationality, setNationality] = useState(currentUser.nationality || 'India');
  const [passportNumber, setPassportNumber] = useState(currentUser.passportNumber || 'Aadhaar Verified');
  const [preferredCurrency, setPreferredCurrency] = useState('INR (₹)');

  // Notification Toggles
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [priceDrops, setPriceDrops] = useState(true);
  const [smsSync, setSmsSync] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({
      name,
      email,
      phone,
      nationality,
      passportNumber,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="profile-page">
      {/* Profile Header */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '3.5rem 0 3rem' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <img
              src={currentUser.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'}
              alt={currentUser.name}
              style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--primary-400)' }}
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
                <h1 style={{ fontSize: '1.85rem', color: '#ffffff' }}>{currentUser.name}</h1>
                <span className="badge badge-accent">
                  <Award size={12} /> {currentUser.tier || 'Gold Traveler'}
                </span>
              </div>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
                {currentUser.email} • Member since {currentUser.memberSince || '2024'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Settings Container */}
      <div className="container section-padding">
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '2.5rem', alignItems: 'start' }}>
          {/* Navigation Sidebar */}
          <div className="card" style={{ padding: '0.75rem' }}>
            <button
              type="button"
              className={`dropdown-item ${activeTab === 'personal' ? 'active' : ''}`}
              style={{
                backgroundColor: activeTab === 'personal' ? 'var(--primary-50)' : 'transparent',
                color: activeTab === 'personal' ? 'var(--primary-800)' : 'inherit',
                fontWeight: activeTab === 'personal' ? '700' : '500',
              }}
              onClick={() => setActiveTab('personal')}
            >
              <User size={18} /> Personal Details
            </button>
            <button
              type="button"
              className={`dropdown-item ${activeTab === 'preferences' ? 'active' : ''}`}
              style={{
                backgroundColor: activeTab === 'preferences' ? 'var(--primary-50)' : 'transparent',
                color: activeTab === 'preferences' ? 'var(--primary-800)' : 'inherit',
                fontWeight: activeTab === 'preferences' ? '700' : '500',
              }}
              onClick={() => setActiveTab('preferences')}
            >
              <Globe size={18} /> Travel Preferences
            </button>
            <button
              type="button"
              className={`dropdown-item ${activeTab === 'notifications' ? 'active' : ''}`}
              style={{
                backgroundColor: activeTab === 'notifications' ? 'var(--primary-50)' : 'transparent',
                color: activeTab === 'notifications' ? 'var(--primary-800)' : 'inherit',
                fontWeight: activeTab === 'notifications' ? '700' : '500',
              }}
              onClick={() => setActiveTab('notifications')}
            >
              <Bell size={18} /> Notifications
            </button>
            <button
              type="button"
              className={`dropdown-item ${activeTab === 'security' ? 'active' : ''}`}
              style={{
                backgroundColor: activeTab === 'security' ? 'var(--primary-50)' : 'transparent',
                color: activeTab === 'security' ? 'var(--primary-800)' : 'inherit',
                fontWeight: activeTab === 'security' ? '700' : '500',
              }}
              onClick={() => setActiveTab('security')}
            >
              <Shield size={18} /> Security & 2FA
            </button>
          </div>

          {/* Form Content Area */}
          <div className="card" style={{ padding: '2.5rem' }}>
            {savedSuccess && (
              <div style={{ backgroundColor: 'var(--success-bg)', color: '#065f46', border: '1px solid var(--success)', padding: '0.85rem 1.25rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600' }}>
                <CheckCircle2 size={18} color="var(--success)" />
                <span>Profile settings successfully saved!</span>
              </div>
            )}

            {activeTab === 'personal' && (
              <form onSubmit={handleSave}>
                <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>Personal Information</h2>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Nationality</label>
                    <input
                      type="text"
                      className="form-control"
                      value={nationality}
                      onChange={(e) => setNationality(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Passport / Travel ID Number (Encrypted)</label>
                  <input
                    type="text"
                    className="form-control"
                    value={passportNumber}
                    onChange={(e) => setPassportNumber(e.target.value)}
                  />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Stored securely for instant border declarations and hotel check-in synchronization.
                  </span>
                </div>

                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                  <Button type="submit" variant="primary" size="md" icon={Save}>
                    Save Changes
                  </Button>
                </div>
              </form>
            )}

            {activeTab === 'preferences' && (
              <div>
                <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>Travel & Experience Preferences</h2>
                <div className="form-group">
                  <label className="form-label">Preferred Display Currency</label>
                  <select
                    className="form-control"
                    value={preferredCurrency}
                    onChange={(e) => setPreferredCurrency(e.target.value)}
                  >
                    <option value="INR (₹)">INR (₹) - Indian Rupee (Default)</option>
                    <option value="USD ($)">USD ($) - US Dollar</option>
                    <option value="EUR (€)">EUR (€) - Euro</option>
                    <option value="GBP (£)">GBP (£) - British Pound</option>
                    <option value="AED (د.إ)">AED (د.إ) - UAE Dirham</option>
                  </select>
                </div>

                <div className="form-group" style={{ marginTop: '1.5rem' }}>
                  <label className="form-label">Favorite Travel Themes</label>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                    {['Beaches & Islands', 'Luxury Escapes', 'Photography', 'Food & Wine', 'High Altitude Treks', 'Wildlife Safaris'].map((tag, i) => (
                      <span key={i} className="badge badge-primary" style={{ padding: '0.45rem 0.85rem', fontSize: '0.85rem' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                  <Button variant="primary" size="md" onClick={() => { setSavedSuccess(true); setTimeout(() => setSavedSuccess(false), 3000); }}>
                    Update Preferences
                  </Button>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>Notification Preferences</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid var(--border-light)' }}>
                    <div>
                      <h4 style={{ fontSize: '1rem' }}>Flight & Price Drop Alerts</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Get notified when your wishlisted destinations drop in price.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={priceDrops}
                      onChange={(e) => setPriceDrops(e.target.checked)}
                      style={{ accentColor: 'var(--primary-600)', width: '20px', height: '20px' }}
                    />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid var(--border-light)' }}>
                    <div>
                      <h4 style={{ fontSize: '1rem' }}>TripSync Weekly Travel Digest</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Curated insider travel guides and seasonal itinerary inspiration.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={emailAlerts}
                      onChange={(e) => setEmailAlerts(e.target.checked)}
                      style={{ accentColor: 'var(--primary-600)', width: '20px', height: '20px' }}
                    />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ fontSize: '1rem' }}>SMS Itinerary & Gate Updates</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Real-time gate and airport transfer SMS notifications.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={smsSync}
                      onChange={(e) => setSmsSync(e.target.checked)}
                      style={{ accentColor: 'var(--primary-600)', width: '20px', height: '20px' }}
                    />
                  </div>
                </div>

                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                  <Button variant="primary" size="md" onClick={() => { setSavedSuccess(true); setTimeout(() => setSavedSuccess(false), 3000); }}>
                    Save Preferences
                  </Button>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>Security & Two-Factor Authentication</h2>
                <div className="form-group">
                  <label className="form-label">Current Password</label>
                  <input type="password" placeholder="••••••••" className="form-control" />
                </div>
                <div className="form-group">
                  <label className="form-label">New Password</label>
                  <input type="password" placeholder="••••••••" className="form-control" />
                </div>
                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                  <Button variant="primary" size="md">
                    Update Password
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
