import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Compass,
  Heart,
  User,
  LogOut,
  LayoutDashboard,
  MapPin,
  Package,
  Calendar,
  MessageSquare,
  ShieldCheck,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTrips } from '../context/TripContext';
import Button from './Button';

export const Navbar = () => {
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const { wishlist } = useTrips();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo" aria-label="TripSync Home">
          <div className="brand-icon-wrapper">
            <Compass size={22} strokeWidth={2.5} />
          </div>
          <span>Trip<span style={{ color: 'var(--primary-600)' }}>Sync</span></span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="nav-links" aria-label="Main Navigation">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/destinations" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Destinations
          </NavLink>
          <NavLink to="/packages" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Packages
          </NavLink>
          <NavLink to="/planner" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Plan My Trip
          </NavLink>
          <NavLink to="/reviews" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Reviews
          </NavLink>
        </nav>

        {/* Navbar Actions (Wishlist, Auth, User Dropdown) */}
        <div className="navbar-actions">
          {/* Wishlist Shortcut Button */}
          <Link
            to="/wishlist"
            className="btn btn-ghost btn-sm"
            style={{ position: 'relative', padding: '0.5rem', borderRadius: '50%' }}
            aria-label="View Wishlist"
            title="Saved Destinations"
          >
            <Heart size={20} color={wishlist.length > 0 ? '#ef4444' : 'currentColor'} fill={wishlist.length > 0 ? '#ef4444' : 'none'} />
            {wishlist.length > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-2px',
                  right: '-2px',
                  background: '#ef4444',
                  color: '#fff',
                  fontSize: '0.7rem',
                  fontWeight: '700',
                  borderRadius: '50%',
                  width: '18px',
                  height: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {wishlist.length}
              </span>
            )}
          </Link>

          {isAuthenticated && user ? (
            <div className="user-profile-menu" ref={dropdownRef}>
              <button
                className="user-avatar-btn"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                aria-expanded={userDropdownOpen}
                aria-label="User Account Menu"
              >
                <img
                  src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'}
                  alt={user.name}
                  className="user-avatar-img"
                />
                <span style={{ fontSize: '0.875rem', fontWeight: '600', maxWidth: '110px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {user.name.split(' ')[0]}
                </span>
                <ChevronDown size={14} color="var(--text-muted)" />
              </button>

              {userDropdownOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <div className="dropdown-user-name">{user.name}</div>
                    <div className="dropdown-user-email">{user.email}</div>
                  </div>
                  <Link to="/dashboard" className="dropdown-item">
                    <LayoutDashboard size={16} />
                    <span>Dashboard</span>
                  </Link>
                  <Link to="/my-trips" className="dropdown-item">
                    <Calendar size={16} />
                    <span>My Bookings</span>
                  </Link>
                  <Link to="/profile" className="dropdown-item">
                    <User size={16} />
                    <span>Account Profile</span>
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" className="dropdown-item" style={{ color: 'var(--primary-700)', fontWeight: '600' }}>
                      <ShieldCheck size={16} />
                      <span>Admin Portal</span>
                    </Link>
                  )}
                  <div style={{ height: '1px', background: 'var(--border-light)', margin: '0.25rem 0' }} />
                  <button className="dropdown-item danger" onClick={handleLogout}>
                    <LogOut size={16} />
                    <span>Log Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Log In
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="primary" size="sm">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile Hamburger Toggle Button */}
          <button
            className="hamburger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu-drawer">
          <ul className="mobile-nav-links">
            <li>
              <NavLink to="/" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
                <Compass size={20} />
                <span>Home</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/destinations" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
                <MapPin size={20} />
                <span>Destinations</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/packages" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
                <Package size={20} />
                <span>Travel Packages</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/planner" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
                <Calendar size={20} />
                <span>Plan My Trip</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/reviews" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
                <MessageSquare size={20} />
                <span>Reviews & Stories</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/wishlist" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
                <Heart size={20} />
                <span>Saved Wishlist ({wishlist.length})</span>
              </NavLink>
            </li>
            {isAuthenticated && (
              <>
                <li>
                  <NavLink to="/dashboard" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
                    <LayoutDashboard size={20} />
                    <span>My Dashboard</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/my-trips" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
                    <Calendar size={20} />
                    <span>My Bookings</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/profile" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
                    <User size={20} />
                    <span>My Profile</span>
                  </NavLink>
                </li>
                {isAdmin && (
                  <li>
                    <NavLink to="/admin" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
                      <ShieldCheck size={20} />
                      <span>Admin Management</span>
                    </NavLink>
                  </li>
                )}
              </>
            )}
          </ul>

          <div className="mobile-auth-actions">
            {isAuthenticated ? (
              <Button variant="danger" fullWidth onClick={handleLogout} icon={LogOut}>
                Log Out ({user?.name})
              </Button>
            ) : (
              <>
                <Link to="/login" style={{ width: '100%' }}>
                  <Button variant="outline" fullWidth>
                    Log In
                  </Button>
                </Link>
                <Link to="/signup" style={{ width: '100%' }}>
                  <Button variant="primary" fullWidth>
                    Create Free Account
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
