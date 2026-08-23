import React, { useState } from 'react';
import {
  AlertTriangle,
  AlertOctagon,
  Info,
  X,
  Wind,
  Droplets,
  CloudRain,
  ShieldAlert,
  Calendar,
} from 'lucide-react';
import { ALERT_LEVELS } from '../services/weatherAlertService.js';

export const WeatherAlert = ({
  alert,
  onDismiss,
  destinationName = 'Destination',
  compact = false,
  className = '',
}) => {
  const [isDismissed, setIsDismissed] = useState(false);

  if (!alert || isDismissed) return null;

  const { level, badge, title, message, recommendations, details } = alert;

  const handleDismiss = () => {
    setIsDismissed(true);
    if (onDismiss) onDismiss();
  };

  // Color & Icon Configuration per Alert Level
  const config = {
    [ALERT_LEVELS.SEVERE]: {
      role: 'alert',
      ariaLive: 'assertive',
      icon: AlertOctagon,
      bg: 'linear-gradient(135deg, #fff1f2 0%, #fee2e2 100%)',
      borderColor: '#ef4444',
      badgeBg: '#dc2626',
      badgeColor: '#ffffff',
      titleColor: '#991b1b',
      textColor: '#7f1d1d',
      iconColor: '#dc2626',
      iconBg: '#fee2e2',
    },
    [ALERT_LEVELS.WARNING]: {
      role: 'alert',
      ariaLive: 'polite',
      icon: AlertTriangle,
      bg: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
      borderColor: '#f59e0b',
      badgeBg: '#d97706',
      badgeColor: '#ffffff',
      titleColor: '#92400e',
      textColor: '#78350f',
      iconColor: '#d97706',
      iconBg: '#fef3c7',
    },
    [ALERT_LEVELS.INFORMATION]: {
      role: 'status',
      ariaLive: 'polite',
      icon: Info,
      bg: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)',
      borderColor: '#0d9488',
      badgeBg: '#0f766e',
      badgeColor: '#ffffff',
      titleColor: '#115e59',
      textColor: '#134e4a',
      iconColor: '#0f766e',
      iconBg: '#ccfbf1',
    },
  }[level] || {
    role: 'status',
    ariaLive: 'polite',
    icon: Info,
    bg: '#f8fafc',
    borderColor: '#cbd5e1',
    badgeBg: '#475569',
    badgeColor: '#ffffff',
    titleColor: '#1e293b',
    textColor: '#334155',
    iconColor: '#475569',
    iconBg: '#e2e8f0',
  };

  const IconComponent = config.icon;

  // Compact Mode (for Cards or Planner sidebar)
  if (compact) {
    return (
      <div
        role={config.role}
        aria-live={config.ariaLive}
        className={`weather-alert-compact ${className}`}
        style={{
          background: config.bg,
          border: `1px solid ${config.borderColor}`,
          borderRadius: 'var(--radius-md)',
          padding: '0.85rem 1rem',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.75rem',
          position: 'relative',
          margin: '0.75rem 0',
        }}
      >
        <IconComponent size={20} color={config.iconColor} style={{ flexShrink: 0, marginTop: '2px' }} />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: '700',
                textTransform: 'uppercase',
                background: config.badgeBg,
                color: config.badgeColor,
                padding: '0.15rem 0.45rem',
                borderRadius: '4px',
              }}
            >
              {badge || level}
            </span>
          </div>
          <p style={{ fontSize: '0.85rem', color: config.textColor, margin: 0, lineHeight: '1.45' }}>
            {message}
          </p>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss weather notice"
          style={{
            background: 'none',
            border: 'none',
            color: config.titleColor,
            cursor: 'pointer',
            padding: '2px',
            opacity: 0.7,
          }}
        >
          <X size={16} />
        </button>
      </div>
    );
  }

  // Full Rich Alert Banner (Destination Details & Primary Views)
  return (
    <aside
      role={config.role}
      aria-live={config.ariaLive}
      className={`weather-alert-banner ${className}`}
      style={{
        background: config.bg,
        border: `1.5px solid ${config.borderColor}`,
        borderRadius: 'var(--radius-lg)',
        padding: '1.5rem',
        marginBottom: '2rem',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        position: 'relative',
      }}
    >
      {/* Top Header Row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: config.iconBg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <IconComponent size={22} color={config.iconColor} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: '800',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  background: config.badgeBg,
                  color: config.badgeColor,
                  padding: '0.2rem 0.6rem',
                  borderRadius: '4px',
                }}
              >
                {badge || level}
              </span>
              <span style={{ fontSize: '0.8rem', color: config.titleColor, fontWeight: '600' }}>
                IMD & Open-Meteo Travel Advisory
              </span>
            </div>
            <h3
              style={{
                fontSize: '1.2rem',
                fontWeight: '800',
                color: config.titleColor,
                margin: '0.25rem 0 0',
              }}
            >
              {title}
            </h3>
          </div>
        </div>

        {/* Dismiss Button */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss weather alert for this view"
          style={{
            background: 'rgba(0,0,0,0.05)',
            border: 'none',
            borderRadius: '6px',
            width: '28px',
            height: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: config.titleColor,
            cursor: 'pointer',
            transition: 'background 0.2s',
          }}
          title="Dismiss advisory"
        >
          <X size={16} />
        </button>
      </div>

      {/* Advisory Message */}
      <p
        style={{
          fontSize: '0.95rem',
          color: config.textColor,
          margin: '1rem 0',
          lineHeight: '1.6',
          fontWeight: '500',
        }}
      >
        {message}
      </p>

      {/* Condition Metric Chips */}
      {details && (
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            marginBottom: recommendations && recommendations.length > 0 ? '1rem' : 0,
            padding: '0.75rem 1rem',
            background: 'rgba(255,255,255,0.65)',
            borderRadius: 'var(--radius-md)',
            border: `1px solid ${config.borderColor}33`,
          }}
        >
          {details.condition && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: config.textColor }}>
              <CloudRain size={15} color={config.iconColor} />
              <span>Condition: <strong>{details.condition}</strong></span>
            </div>
          )}
          {details.temperature && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: config.textColor }}>
              <span>Temp: <strong>{details.temperature}</strong></span>
            </div>
          )}
          {details.precipitationProbability && details.precipitationProbability !== '0%' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: config.textColor }}>
              <Droplets size={15} color={config.iconColor} />
              <span>Rain Probability: <strong>{details.precipitationProbability}</strong></span>
            </div>
          )}
          {details.windSpeed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: config.textColor }}>
              <Wind size={15} color={config.iconColor} />
              <span>Wind: <strong>{details.windSpeed}</strong></span>
            </div>
          )}
        </div>
      )}

      {/* Practical Travel Recommendations */}
      {recommendations && recommendations.length > 0 && (
        <div style={{ borderTop: `1px solid ${config.borderColor}40`, paddingTop: '0.75rem', marginTop: '0.75rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', color: config.titleColor, letterSpacing: '0.03em' }}>
            Recommended Travel Planning Precautions:
          </span>
          <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.25rem', color: config.textColor, fontSize: '0.875rem' }}>
            {recommendations.map((tip, idx) => (
              <li key={idx} style={{ marginBottom: '0.25rem', lineHeight: '1.45' }}>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
};

export default WeatherAlert;
