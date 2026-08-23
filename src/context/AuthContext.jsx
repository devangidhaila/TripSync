import React, { createContext, useContext, useState, useEffect } from 'react';
import { USER_MOCK_DATA } from '../services/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Initialize with a default logged-in mock traveler for full interactive experience
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('tripsync_user');
    return saved ? JSON.parse(saved) : USER_MOCK_DATA.profile;
  });
  const [role, setRole] = useState(() => {
    return localStorage.getItem('tripsync_role') || 'user';
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('tripsync_user', JSON.stringify(user));
      localStorage.setItem('tripsync_role', role);
    } else {
      localStorage.removeItem('tripsync_user');
      localStorage.removeItem('tripsync_role');
    }
  }, [user, role]);

  const login = (email, password) => {
    // Normal login simulation
    const mockUser = {
      ...USER_MOCK_DATA.profile,
      email: email || USER_MOCK_DATA.profile.email,
      name: email ? email.split('@')[0] : USER_MOCK_DATA.profile.name,
    };
    setUser(mockUser);
    setRole('user');
    return { success: true };
  };

  const demoLoginUser = () => {
    setUser(USER_MOCK_DATA.profile);
    setRole('user');
    return { success: true };
  };

  const demoLoginAdmin = () => {
    setUser({
      id: 'adm-001',
      name: 'Alexander Ross (Admin)',
      email: 'admin@tripsync.io',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      role: 'admin',
      tier: 'Administrator',
    });
    setRole('admin');
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    setRole('guest');
  };

  const updateProfile = (updatedFields) => {
    setUser((prev) => ({
      ...prev,
      ...updatedFields,
    }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated: !!user,
        isAdmin: role === 'admin',
        login,
        demoLoginUser,
        demoLoginAdmin,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
