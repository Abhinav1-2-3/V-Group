import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProjectMockupVisual from './ProjectMockupVisual';

export default function ProjectCard({ project, onSelect }) {
  return (
    <article
      className="card card-interactive project-card"
      onClick={() => onSelect(project)}
      tabIndex={0}
      role="button"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      aria-label={`View details for concept project ${project.title}`}
      style={{ padding: 0 }}
    >
      {/* Visual Preview Container */}
      <div className="project-visual-preview" style={{ background: project.previewBg }}>
        <span className="project-badge-pill">{project.badge || "Concept Showcase"}</span>
        <div style={{ width: '100%', height: '100%', maxWidth: '380px' }}>
          <ProjectMockupVisual
            mockupType={project.mockupType}
            title={project.title}
            accentColor={project.accentColor}
          />
        </div>
      </div>

      {/* Card Content Body */}
      <div className="project-card-body">
        <div className="project-card-header">
          <span className="project-meta-category">{project.category}</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            {project.year || "2026"}
          </span>
        </div>

        <h3 style={{ fontSize: '1.4rem', marginBottom: '0.35rem' }}>
          {project.title} — <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-secondary)' }}>{project.subtitle}</span>
        </h3>

        <p className="project-card-desc">{project.shortDescription}</p>

        {/* Tech Tags */}
        <div className="project-tech-tags" aria-label="Technologies used">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
          {project.technologies.length > 4 && (
            <span className="tech-tag">+{project.technologies.length - 4}</span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <span>View Project</span>
            <ArrowUpRight size={16} />
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Demonstration Concept</span>
        </div>
      </div>
    </article>
  );
}
