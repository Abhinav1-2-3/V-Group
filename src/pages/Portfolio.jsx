import React, { useState } from 'react';
import { ShieldAlert, Sparkles, Filter } from 'lucide-react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import Button from '../components/Button';
import { projects, projectCategories } from '../data/projects';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.categorySlug === activeCategory);

  return (
    <>
      <SEO
        title="Portfolio & Concept Showcases — Modern Web & UI/UX"
        description="Explore V GROUP's curated demonstration concept projects: NOVA SaaS Dashboard, AUREL Luxury E-commerce, ORBIT AI Platform, and MONO Architectural Studio."
      />

      {/* Hero / Header */}
      <section className="section" style={{ paddingTop: 'clamp(4rem, 8vw, 6rem)', paddingBottom: 'clamp(2.5rem, 5vw, 3.5rem)' }}>
        <div className="container">
          <div style={{ maxWidth: '820px' }}>
            <div className="badge">
              <span className="badge-dot" aria-hidden="true" />
              <span>Demonstration Portfolio</span>
            </div>
            <h1 style={{ marginBottom: '1.5rem', lineHeight: 1.15 }}>
              Selected work &<br />
              <span className="gradient-text-accent">concept showcases.</span>
            </h1>
            <p style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              A curated index of creative prototypes and engineering showcases built to illustrate our design thinking, component craftsmanship, and technical capability.
            </p>
          </div>
        </div>
      </section>

      {/* Concept Disclaimer Alert Card */}
      <section style={{ paddingBottom: '2.5rem' }}>
        <div className="container">
          <div className="footer-disclaimer-card" style={{
            background: 'rgba(23, 27, 38, 0.7)',
            borderColor: 'rgba(167, 139, 250, 0.25)',
            padding: '1.25rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <ShieldAlert size={22} color="var(--accent)" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.875rem' }}>
              <strong style={{ color: 'var(--accent)' }}>Demonstration Showcase Notice: </strong>
              All projects displayed below (NOVA, AUREL, ORBIT, MONO) are demonstration concept designs created to show technical stack architecture, UI system design, and responsive behaviors.
            </div>
          </div>
        </div>
      </section>

      {/* Project Grid & Filters */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {/* Category Filter Tabs */}
          <div className="filter-tabs" role="tablist" aria-label="Portfolio Category Filters">
            {projectCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`filter-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Project Cards Grid */}
          <div className="portfolio-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(proj) => setSelectedProject(proj)}
              />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-muted)' }}>
              No projects found in this category.
            </div>
          )}
        </div>
      </section>

      {/* CTA Box */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container text-center" style={{ textAlign: 'center', maxWidth: '720px', marginInline: 'auto' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: '1rem' }}>
            Looking for something tailored?
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '2rem' }}>
            We work closely with clients to build custom digital solutions matching their exact business model, tech stack, and user requirements.
          </p>
          <Button to="/contact" variant="primary" size="lg">
            Let's Discuss Your Idea
          </Button>
        </div>
      </section>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
