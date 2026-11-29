import React from 'react';
import { ArrowLeft, Home, Compass } from 'lucide-react';
import SEO from '../components/SEO';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <>
      <SEO
        title="404 — Page Not Found"
        description="The page you requested could not be found. Return to V GROUP home or explore our services and portfolio."
      />

      <section className="section" style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative'
      }}>
        {/* Ambient glow */}
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '400px',
          height: '250px',
          background: 'radial-gradient(ellipse at center, rgba(167, 139, 250, 0.12) 0%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none'
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '640px' }}>
          <div style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(5rem, 12vw, 8rem)',
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: '-0.04em',
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(167, 139, 250, 0.8) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            404
          </div>

          <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: '1rem' }}>
            Page Not Found
          </h1>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2.5rem' }}>
            The page you are looking for might have been moved, renamed, or temporarily unavailable. Let's get you back to familiar coordinates.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Button to="/" variant="primary" size="lg" icon={Home} iconPosition="left">
              Return Home
            </Button>
            <Button to="/portfolio" variant="secondary" size="lg" icon={Compass} iconPosition="left">
              Explore Portfolio
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
