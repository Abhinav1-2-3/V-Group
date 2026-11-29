import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Palette, Sparkles, Cpu, Layers } from 'lucide-react';

const iconMap = {
  Code2: Code2,
  Palette: Palette,
  Sparkles: Sparkles,
  Cpu: Cpu,
  Layers: Layers
};

export default function ServiceCard({ service, showLink = true }) {
  const IconComponent = iconMap[service.iconName] || Code2;

  return (
    <div className="card card-interactive service-card">
      <div>
        <div className="service-icon-box" aria-hidden="true">
          <IconComponent size={26} />
        </div>
        <h3 className="service-card-title">{service.title}</h3>
        <p className="service-card-desc">{service.shortDescription}</p>
      </div>

      {showLink && (
        <Link
          to={`/services#${service.slug || service.id}`}
          className="service-card-link"
          aria-label={`Learn more about ${service.title}`}
        >
          <span>Learn More</span>
          <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}
