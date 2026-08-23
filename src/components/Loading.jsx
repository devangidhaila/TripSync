import React from 'react';

export const Loading = ({ text = 'Syncing travel adventures...', fullPage = false }) => {
  return (
    <div
      className="loading-container"
      style={fullPage ? { minHeight: '60vh', width: '100%' } : {}}
      role="status"
      aria-live="polite"
    >
      <div className="spinner" />
      <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
        {text}
      </p>
    </div>
  );
};

export const SkeletonCard = () => {
  return (
    <div className="card" style={{ height: '380px', display: 'flex', flexDirection: 'column' }}>
      <div className="skeleton" style={{ width: '100%', height: '200px' }} />
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', flexGrow: 1 }}>
        <div className="skeleton" style={{ width: '40%', height: '14px' }} />
        <div className="skeleton" style={{ width: '85%', height: '24px' }} />
        <div className="skeleton" style={{ width: '100%', height: '16px' }} />
        <div className="skeleton" style={{ width: '70%', height: '16px' }} />
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="skeleton" style={{ width: '30%', height: '24px' }} />
          <div className="skeleton" style={{ width: '35%', height: '36px', borderRadius: 'var(--radius-pill)' }} />
        </div>
      </div>
    </div>
  );
};

export const SkeletonGrid = ({ count = 6 }) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
};

export default Loading;
