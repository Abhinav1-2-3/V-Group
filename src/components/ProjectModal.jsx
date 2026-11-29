import React, { useEffect, useRef } from 'react';
import { X, CheckCircle2, ShieldAlert, ArrowUpRight, Code, Layers } from 'lucide-react';
import ProjectMockupVisual from './ProjectMockupVisual';
import Button from './Button';

export default function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    // Handle ESC key
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    // Focus close button initially
    if (modalRef.current) {
      modalRef.current.focus();
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="modal-dialog"
        ref={modalRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span className="badge" style={{ marginBottom: 0 }}>
                <span className="badge-dot" aria-hidden="true" />
                {project.category}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                {project.year || "2026"}
              </span>
            </div>
            <h2 id="modal-project-title" style={{ fontSize: '1.75rem', marginTop: '0.4rem' }}>
              {project.title}
              <span style={{ fontSize: '1.1rem', fontWeight: 500, color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>
                — {project.subtitle}
              </span>
            </h2>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          {/* Concept Banner */}
          <div className="footer-disclaimer-card" style={{ marginBottom: '1.5rem', background: 'rgba(167, 139, 250, 0.05)', borderColor: 'rgba(167, 139, 250, 0.25)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)' }}>
              <ShieldAlert size={16} />
              <strong>Demonstration Concept Project</strong>
            </div>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.825rem' }}>
              This project is a conceptual showcase developed by V GROUP to demonstrate our architectural rigor, design craft, and component architecture.
            </p>
          </div>

          {/* Interactive Visual Mockup Preview */}
          <div className="modal-mockup-wrapper" style={{ height: '260px', background: project.previewBg, padding: '1rem' }}>
            <ProjectMockupVisual
              mockupType={project.mockupType}
              title={project.title}
              accentColor={project.accentColor}
            />
          </div>

          {/* Metrics Grid */}
          {project.highlights && (
            <div className="modal-metrics-grid">
              {project.highlights.map((item, idx) => (
                <div key={idx} className="metric-card">
                  <div className="metric-label">{item.label}</div>
                  <div className="metric-value">{item.value}</div>
                </div>
              ))}
            </div>
          )}

          {/* Overview */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.65rem' }}>Project Overview</h3>
            <p style={{ fontSize: '1rem', lineHeight: 1.7 }}>{project.fullDescription}</p>
          </div>

          {/* Design Objective */}
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            marginBottom: '2rem'
          }}>
            <h4 style={{ fontSize: '1.05rem', color: 'var(--accent)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers size={18} />
              Design & Architectural Objective
            </h4>
            <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.6 }}>{project.designObjective}</p>
          </div>

          {/* Key Deliverables */}
          {project.deliverables && (
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.85rem' }}>Key Deliverables & Specifications</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.65rem' }}>
                {project.deliverables.map((deliv, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                    <CheckCircle2 size={16} color="var(--accent)" />
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technologies Used */}
          <div style={{ marginBottom: '2rem' }}>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Code size={18} color="var(--accent)" />
              Technologies & Tools
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag" style={{ fontSize: '0.85rem', padding: '0.35rem 0.75rem' }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
            <Button variant="secondary" onClick={onClose}>
              Close Preview
            </Button>
            <Button variant="primary" to="/contact" icon={ArrowUpRight} onClick={onClose}>
              Discuss a Similar Project
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
