import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle, Sparkles, Code2, Compass, Layers, ShieldCheck, Zap } from 'lucide-react';
import SEO from '../components/SEO';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import { services } from '../data/services';
import { projects } from '../data/projects';

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(null);

  // Take 3 featured projects for Home page
  const featuredProjects = projects.filter(p => p.isFeatured).slice(0, 3);

  const steps = [
    {
      num: "01",
      title: "Discover",
      desc: "We analyze your audience, competitive landscape, technical goals, and operational challenges to unearth clear opportunities."
    },
    {
      num: "02",
      title: "Strategize",
      desc: "We define the digital roadmap, information architecture, visual tone, and modular technical stack suited to your specific trajectory."
    },
    {
      num: "03",
      title: "Design & Develop",
      desc: "We iteratively craft intuitive design systems and build high-performance, accessible code with continuous feedback loops."
    },
    {
      num: "04",
      title: "Deliver",
      desc: "We rigorously test performance, responsiveness, and cross-browser resilience before launching seamless production environments."
    }
  ];

  return (
    <>
      <SEO
        title="Digital Experiences. Built for Growth."
        description="We design and develop meaningful digital experiences that help ambitious businesses move forward. Explore website development, UI/UX design, and technology solutions."
      />

      {/* ==================================================
          A. HERO SECTION
          ================================================== */}
      <section className="hero-section" style={{
        position: 'relative',
        paddingTop: 'clamp(5rem, 10vw, 8rem)',
        paddingBottom: 'clamp(4rem, 8vw, 7rem)',
        overflow: 'hidden'
      }}>
        {/* Abstract Glowing CSS Ambient Sphere */}
        <div style={{
          position: 'absolute',
          top: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(90vw, 800px)',
          height: '420px',
          background: 'radial-gradient(ellipse at center, rgba(167, 139, 250, 0.16) 0%, rgba(99, 102, 241, 0.08) 45%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '860px', marginInline: 'auto', textAlign: 'center' }}>
            {/* Concept Agency Pill */}
            <div className="badge">
              <span className="badge-dot" aria-hidden="true" />
              <span>Digital Solutions Agency • Concept Showcase</span>
            </div>

            {/* Main Headline */}
            <h1 style={{ marginBottom: '1.5rem', lineHeight: 1.12 }}>
              Digital experiences.<br />
              <span className="gradient-text-accent">Built for growth.</span>
            </h1>

            {/* Supporting Text */}
            <p style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              maxWidth: '680px',
              marginInline: 'auto',
              marginBottom: '2.5rem'
            }}>
              We design and develop meaningful digital experiences that help ambitious businesses move forward.
            </p>

            {/* CTA Buttons */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '3.5rem'
            }}>
              <Button to="/portfolio" variant="primary" size="lg" icon={ArrowRight}>
                Explore Our Work
              </Button>
              <Button to="/contact" variant="secondary" size="lg">
                Let's Talk
              </Button>
            </div>

            {/* Trust Indicators / Badges */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 'clamp(1rem, 3vw, 2.5rem)',
              paddingTop: '2rem',
              borderTop: '1px solid var(--border-subtle)',
              color: 'var(--text-muted)',
              fontSize: '0.85rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Zap size={16} color="var(--accent)" />
                <span>Engineered for Speed</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={16} color="var(--accent)" />
                <span>Accessible & WCAG Compliant</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Layers size={16} color="var(--accent)" />
                <span>Modular Design Systems</span>
              </div>
            </div>
          </div>

          {/* Abstract Hero Tech Visual Composition */}
          <div style={{
            marginTop: 'clamp(3rem, 6vw, 4.5rem)',
            background: 'linear-gradient(180deg, rgba(23, 27, 38, 0.75) 0%, rgba(17, 20, 28, 0.95) 100%)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(1.5rem, 3vw, 2.5rem)',
            boxShadow: 'var(--shadow-lg), 0 0 40px rgba(167, 139, 250, 0.08)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Top decorative browser strip */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '1.25rem',
              marginBottom: '1.5rem',
              borderBottom: '1px solid var(--border-subtle)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#10B981' }} />
                <span style={{ marginLeft: '0.75rem', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                  vgroup.agency/framework-preview
                </span>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontFamily: 'var(--font-mono)', background: 'var(--accent-soft)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                V-CORE • REACT 18 + VITE
              </span>
            </div>

            {/* Hero Grid Highlights */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.5rem'
            }}>
              <div style={{ background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ color: 'var(--accent)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Code2 size={20} />
                  <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Clean Architecture</span>
                </div>
                <p style={{ fontSize: '0.875rem', margin: 0, color: 'var(--text-secondary)' }}>
                  Separation of concerns, reusable components, and performant state management.
                </p>
              </div>

              <div style={{ background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ color: 'var(--accent)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Sparkles size={20} />
                  <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Visual Storytelling</span>
                </div>
                <p style={{ fontSize: '0.875rem', margin: 0, color: 'var(--text-secondary)' }}>
                  Editorial typography, restrained micro-interactions, and high-contrast dark aesthetics.
                </p>
              </div>

              <div style={{ background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ color: 'var(--accent)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Zap size={20} />
                  <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Built for Growth</span>
                </div>
                <p style={{ fontSize: '0.875rem', margin: 0, color: 'var(--text-secondary)' }}>
                  Engineered to scale from nascent MVP to high-traffic enterprise solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          B. INTRODUCTION SECTION
          ================================================== */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'clamp(2rem, 5vw, 4rem)',
            alignItems: 'center'
          }}>
            <div>
              <div className="badge">
                <span className="badge-dot" aria-hidden="true" />
                <span>Introduction</span>
              </div>
              <h2 style={{ marginBottom: '1.25rem' }}>Technology meets creativity.</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
                At V GROUP, we believe exceptional digital experiences occur when strategic design and advanced engineering operate in complete synergy.
              </p>
              <p style={{ lineHeight: 1.7, marginBottom: '2rem' }}>
                We partner with startups, emerging brands, and established companies to translate complex technical challenges into elegant, intuitive digital platforms. From bespoke web applications to immersive brand systems, every touchpoint is designed to foster credibility and elevate user engagement.
              </p>
              <Button to="/about" variant="outline" icon={ArrowRight}>
                Discover Our Story
              </Button>
            </div>

            {/* Minimalist Graphic Panel */}
            <div className="card" style={{ padding: 'clamp(2rem, 4vw, 3rem)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--accent)' }}>
                The V GROUP Standard
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <CheckCircle size={22} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>Precision Engineering</strong>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Semantic markup, component reusability, and strict accessibility standards.</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <CheckCircle size={22} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>Intentional UI/UX</strong>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>No decorative noise. Every layout decision serves clarity, speed, and conversion.</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <CheckCircle size={22} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>Transparent Execution</strong>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Milestone-driven roadmaps, open staging environments, and prompt feedback cycles.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          C. SERVICES PREVIEW
          ================================================== */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3.5rem' }}>
            <div>
              <div className="badge">
                <span className="badge-dot" aria-hidden="true" />
                <span>Our Capabilities</span>
              </div>
              <h2 className="section-title">End-to-End Digital Services</h2>
              <p className="section-subtitle">
                Tailored digital solutions built with technical capability, creative vision, and scalable modern foundations.
              </p>
            </div>
            <Button to="/services" variant="outline" icon={ArrowRight}>
              View All Services
            </Button>
          </div>

          <div className="services-grid-4">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          D. FEATURED PROJECTS
          ================================================== */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3.5rem' }}>
            <div>
              <div className="badge">
                <span className="badge-dot" aria-hidden="true" />
                <span>Concept Work</span>
              </div>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                Demonstration prototypes showcasing our capabilities in dashboard architecture, luxury commerce, and developer tools.
              </p>
            </div>
            <Button to="/portfolio" variant="outline" icon={ArrowRight}>
              Explore Full Portfolio
            </Button>
          </div>

          <div className="portfolio-grid">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(proj) => setSelectedProject(proj)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          E. OUR APPROACH
          ================================================== */}
      <section className="section">
        <div className="container">
          <SectionHeading
            badge="Process"
            title="Our Four-Step Approach"
            subtitle="A disciplined, repeatable methodology that turns complex requirements into high-value digital reality."
            center={true}
          />

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem'
          }}>
            {steps.map((step) => (
              <div key={step.num} className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  color: 'var(--accent)',
                  marginBottom: '1rem'
                }}>
                  {step.num}
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{step.title}</h3>
                <p style={{ fontSize: '0.925rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          F. CALL TO ACTION
          ================================================== */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, rgba(23, 27, 38, 0.95) 0%, rgba(17, 20, 28, 0.98) 100%)',
            border: '1px solid rgba(167, 139, 250, 0.3)',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(2.5rem, 6vw, 4.5rem)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), 0 0 40px rgba(167, 139, 250, 0.1)'
          }}>
            <div style={{
              position: 'absolute',
              top: '-50%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '600px',
              height: '300px',
              background: 'radial-gradient(circle, rgba(167, 139, 250, 0.15) 0%, transparent 70%)',
              pointerEvents: 'none'
            }} />

            <div style={{ position: 'relative', zIndex: 1, maxWidth: '640px', marginInline: 'auto' }}>
              <div className="badge">
                <span className="badge-dot" aria-hidden="true" />
                <span>Let's Connect</span>
              </div>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.25rem' }}>
                Have an idea? Let's make it happen.
              </h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2.25rem', lineHeight: 1.6 }}>
                Whether you are launching a new startup, modernizing an existing web platform, or seeking a complete design system, we are ready to assist.
              </p>
              <Button to="/contact" variant="primary" size="lg" icon={ArrowUpRight}>
                Start a Conversation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Modal for Project details */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
