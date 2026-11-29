import React from 'react';
import { ArrowRight, ArrowUpRight, Compass, Target, Eye, Lightbulb, Shield, Sparkles, Award, Repeat, Users, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  const values = [
    {
      title: "Innovation",
      desc: "We explore forward-looking technologies and methodologies to build resilient, modern solutions.",
      icon: Lightbulb
    },
    {
      title: "Integrity",
      desc: "Transparent communication, truthful capability representation, and honest client partnerships.",
      icon: Shield
    },
    {
      title: "Creativity",
      desc: "Original visual thinking paired with disciplined design systems that leave lasting impressions.",
      icon: Sparkles
    },
    {
      title: "Quality",
      desc: "Uncompromising code cleanliness, responsive performance benchmarks, and accessible UI.",
      icon: Award
    },
    {
      title: "Continuous Improvement",
      desc: "Constant iteration and sharpening of our architectural patterns and design libraries.",
      icon: Repeat
    },
    {
      title: "User-Centered Thinking",
      desc: "Putting user ergonomics, intuitive workflows, and clarity at the heart of every layout.",
      icon: Users
    }
  ];

  return (
    <>
      <SEO
        title="About Us — Purpose, Mission & Values"
        description="Learn about V GROUP's identity, philosophy, and dedication to creating purposeful digital experiences through technology and thoughtful design."
      />

      {/* Header / Introduction */}
      <section className="section" style={{ paddingTop: 'clamp(4rem, 8vw, 6rem)', paddingBottom: 'clamp(3rem, 6vw, 4.5rem)' }}>
        <div className="container">
          <div style={{ maxWidth: '820px' }}>
            <div className="badge">
              <span className="badge-dot" aria-hidden="true" />
              <span>About V GROUP</span>
            </div>
            <h1 style={{ marginBottom: '1.5rem', lineHeight: 1.15 }}>
              Dedicated to purposeful<br />
              <span className="gradient-text-accent">digital craftsmanship.</span>
            </h1>
            <p style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              V GROUP is a modern digital solutions agency founded on the belief that digital presence should be engineered with precision, designed with restraint, and built to accelerate tangible business growth.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story & Identity */}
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
                <span>Our Story</span>
              </div>
              <h2 style={{ marginBottom: '1.25rem' }}>The Concept Behind the Agency</h2>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                The digital landscape is inundated with generic templates, fragile codebases, and visual clutter that distracts from core messaging. V GROUP was conceived as an alternative: an agile, technically capable agency dedicated to architectural clarity and intentional design.
              </p>
              <p style={{ lineHeight: 1.7, marginBottom: '1.5rem' }}>
                Rather than treating website development and design as separate disciplines, we unify them from day one. Our cross-functional focus ensures that visual concepts are immediately translated into robust, accessible, and fast-loading web reality.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Button to="/services" variant="primary" icon={ArrowRight}>
                  Explore Services
                </Button>
                <Button to="/portfolio" variant="secondary">
                  View Concept Work
                </Button>
              </div>
            </div>

            <div className="card" style={{ padding: 'clamp(2rem, 4vw, 3rem)' }}>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                Guiding Principles
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ padding: '1rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: '0.25rem' }}>Form Follows Function</div>
                  <p style={{ fontSize: '0.9rem', margin: 0 }}>Aesthetic beauty should emerge organically from clarity of purpose and seamless usability.</p>
                </div>
                <div style={{ padding: '1rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: '0.25rem' }}>Performance as a Feature</div>
                  <p style={{ fontSize: '0.9rem', margin: 0 }}>Fast load times, minimal bundle weights, and fluid transitions create immediate trust.</p>
                </div>
                <div style={{ padding: '1rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: '0.25rem' }}>Resilient Architecture</div>
                  <p style={{ fontSize: '0.9rem', margin: 0 }}>Maintainable, modular codebases designed to expand cleanly alongside business evolution.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section">
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}>
            {/* Mission */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', padding: 'clamp(2rem, 4vw, 3rem)' }}>
              <div style={{ width: 52, height: 52, borderRadius: 'var(--radius-md)', background: 'var(--accent-soft)', border: '1px solid rgba(167, 139, 250, 0.3)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <Target size={28} />
              </div>
              <div className="badge" style={{ width: 'fit-content' }}>
                <span>Our Mission</span>
              </div>
              <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem', lineHeight: 1.3 }}>
                "To create purposeful digital experiences through technology, creativity, and thoughtful design."
              </h3>
              <p style={{ fontSize: '0.975rem', lineHeight: 1.7, color: 'var(--text-secondary)', marginTop: 'auto' }}>
                Every line of code we write and every layout we craft exists to solve a real objective: increasing conversion, building lasting brand prestige, or streamlining complex digital operations.
              </p>
            </div>

            {/* Vision */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', padding: 'clamp(2rem, 4vw, 3rem)' }}>
              <div style={{ width: 52, height: 52, borderRadius: 'var(--radius-md)', background: 'var(--accent-soft)', border: '1px solid rgba(167, 139, 250, 0.3)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <Eye size={28} />
              </div>
              <div className="badge" style={{ width: 'fit-content' }}>
                <span>Our Vision</span>
              </div>
              <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem', lineHeight: 1.3 }}>
                "To make digital innovation accessible and meaningful for businesses of every scale."
              </h3>
              <p style={{ fontSize: '0.975rem', lineHeight: 1.7, color: 'var(--text-secondary)', marginTop: 'auto' }}>
                We envision a web ecosystem where ambitious ventures of all sizes can leverage high-grade UI/UX systems and robust web development without unnecessary complexity or bloated overhead.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <SectionHeading
            badge="Culture & Standards"
            title="Our Core Values"
            subtitle="The foundational beliefs that guide our technical design decisions, client relations, and creative exploration."
            center={true}
          />

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {values.map((val) => {
              const ValIcon = val.icon;
              return (
                <div key={val.title} className="card card-interactive" style={{ height: '100%' }}>
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--accent-soft)',
                    border: '1px solid rgba(167, 139, 250, 0.2)',
                    color: 'var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.25rem'
                  }}>
                    <ValIcon size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.65rem' }}>{val.title}</h3>
                  <p style={{ fontSize: '0.925rem', lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0 }}>
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="section">
        <div className="container">
          <div className="card" style={{
            maxWidth: '960px',
            marginInline: 'auto',
            padding: 'clamp(2rem, 5vw, 4rem)',
            position: 'relative'
          }}>
            <div className="badge">
              <span className="badge-dot" aria-hidden="true" />
              <span>Our Philosophy</span>
            </div>
            <h2 style={{ marginBottom: '1.5rem', lineHeight: 1.25 }}>
              The intersection of good design, practical technology, and user experience.
            </h2>
            <div style={{ fontSize: '1.05rem', lineHeight: 1.75, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p>
                We believe that software should be pleasant to look at, intuitive to operate, and engineered for resilience. Flashy animations without functional substance lead to cognitive exhaustion. Conversely, powerful technology wrapped in poor ergonomics fails to connect with users.
              </p>
              <p>
                By maintaining a relentless standard across typography, responsive spacing, keyboard accessibility, and state feedback, we build digital products that feel effortless and trustworthy from the first millisecond.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem',
              marginTop: '2.5rem',
              paddingTop: '2rem',
              borderTop: '1px solid var(--border-subtle)'
            }}>
              <div>
                <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent)', fontFamily: 'var(--font-heading)' }}>01</span>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.25rem' }}>Cognitive Restraint</div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Prioritizing content over decorative distractions.</p>
              </div>
              <div>
                <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent)', fontFamily: 'var(--font-heading)' }}>02</span>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.25rem' }}>Fluid Ergonomics</div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Responsive layouts that feel native across all screens.</p>
              </div>
              <div>
                <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent)', fontFamily: 'var(--font-heading)' }}>03</span>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.25rem' }}>Empathetic Systems</div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Accessible contrast, screen-reader markup, and focus states.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, rgba(23, 27, 38, 0.9) 0%, rgba(17, 20, 28, 0.95) 100%)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(2.5rem, 5vw, 4rem)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '2rem'
          }}>
            <div style={{ maxWidth: '580px' }}>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: '0.75rem' }}>
                Ready to work together?
              </h2>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '1.05rem' }}>
                Explore our full spectrum of digital services or get in touch directly to discuss your upcoming project.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Button to="/services" variant="secondary" size="lg">
                View Services
              </Button>
              <Button to="/contact" variant="primary" size="lg" icon={ArrowUpRight}>
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
