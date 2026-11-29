import React from 'react';

export default function SectionHeading({
  badge,
  title,
  subtitle,
  center = false,
  className = ''
}) {
  return (
    <div className={`section-header ${center ? 'section-header-center' : ''} ${className}`}>
      {badge && (
        <div className="badge">
          <span className="badge-dot" aria-hidden="true"></span>
          <span>{badge}</span>
        </div>
      )}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
