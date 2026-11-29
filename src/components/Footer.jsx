import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Twitter, Linkedin, Dribbble, ShieldAlert, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-col">
            <div className="nav-brand" style={{ marginBottom: '0.75rem' }}>
              <div className="nav-logo-icon">
                <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="48" height="48" rx="12" fill="#171B26" stroke="rgba(255,255,255,0.12)" strokeWidth="1"/>
                  <path d="M12 14L24 34L36 14" stroke="url(#foot-v-grad)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M20 14L24 21L28 14" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/>
                  <defs>
                    <linearGradient id="foot-v-grad" x1="12" y1="14" x2="36" y2="34" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#C084FC"/>
                      <stop offset="0.5" stopColor="#A78BFA"/>
                      <stop offset="1" stopColor="#6366F1"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span>V GROUP</span>
            </div>
            <p className="footer-brand-desc">
              Digital experiences. Built for growth. We design and engineer purposeful digital solutions for ambitious organizations worldwide.
            </p>
            <div className="footer-social-links" aria-label="Social media channels">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="GitHub Profile">
                <Github size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="X / Twitter Profile">
                <Twitter size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn Profile">
                <Linkedin size={18} />
              </a>
              <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Dribbble Showcase">
                <Dribbble size={18} />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="footer-col">
            <h4 className="footer-title">Navigation</h4>
            <div className="footer-links">
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/about" className="footer-link">About Us</Link>
              <Link to="/services" className="footer-link">Services</Link>
              <Link to="/portfolio" className="footer-link">Portfolio</Link>
              <Link to="/contact" className="footer-link">Contact</Link>
            </div>
          </div>

          {/* Services Column */}
          <div className="footer-col">
            <h4 className="footer-title">Capabilities</h4>
            <div className="footer-links">
              <Link to="/services#website-development" className="footer-link">Website Development</Link>
              <Link to="/services#ui-ux-design" className="footer-link">UI/UX Design</Link>
              <Link to="/services#branding-identity" className="footer-link">Branding & Identity</Link>
              <Link to="/services#digital-solutions" className="footer-link">Digital Solutions</Link>
              <Link to="/portfolio" className="footer-link">Concept Showcases</Link>
            </div>
          </div>

          {/* Demonstration Notice Column */}
          <div className="footer-col">
            <h4 className="footer-title">Project Notice</h4>
            <div className="footer-disclaimer-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem', color: 'var(--accent)' }}>
                <ShieldAlert size={16} />
                <strong>Demonstration Agency</strong>
              </div>
              <p style={{ margin: 0 }}>
                V GROUP is an elite concept agency demonstration. Projects presented are creative prototypes illustrating design and technical capability.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div>
            &copy; {currentYear} V GROUP. Digital experiences. Built for growth.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <span>Crafted with React, Vite & Modern CSS</span>
            <span style={{ color: 'var(--border-hover)' }}>•</span>
            <Link to="/contact" style={{ color: 'var(--accent)' }}>Initiate Inquiry</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
