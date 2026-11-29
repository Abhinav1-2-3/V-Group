import React from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Code2, Palette, Sparkles, Cpu, Layers } from 'lucide-react';
import SEO from '../components/SEO';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import { services } from '../data/services';
import { faqs } from '../data/faqs';

const iconMap = {
  Code2: Code2,
  Palette: Palette,
  Sparkles: Sparkles,
  Cpu: Cpu,
  Layers: Layers
};

export default function Services() {
  return (
    <>
      <SEO
        title="Services & Capabilities — Web, Design, Branding"
        description="Comprehensive digital solutions: Website Development, UI/UX Design, Branding & Identity, and Custom Digital Solutions built for scalable growth."
      />

      {/* Hero / Header */}
      <section className="section" style={{ paddingTop: 'clamp(4rem, 8vw, 6rem)', paddingBottom: 'clamp(3rem, 6vw, 4.5rem)' }}>
        <div className="container">
          <div style={{ maxWidth: '820px' }}>
            <div className="badge">
              <span className="badge-dot" aria-hidden="true" />
              <span>Services & Capabilities</span>
            </div>
            <h1 style={{ marginBottom: '1.5rem', lineHeight: 1.15 }}>
              Engineered for impact.<br />
              <span className="gradient-text-accent">Designed for longevity.</span>
            </h1>
            <p style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              From robust full-stack web applications to holistic brand identity systems, we combine deep engineering know-how with meticulous aesthetic craft.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Services Breakdown */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {services.map((service, index) => {
            const IconComp = iconMap[service.iconName] || Code2;
            return (
              <div
                key={service.id}
                id={service.slug}
                className="service-detailed-block"
              >
                <div className="service-detailed-grid">
                  {/* Left Column: Descriptions & Deliverables */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.25rem' }}>
                      <div className="service-icon-box" style={{ margin: 0, width: 48, height: 48 }}>
                        <IconComp size={24} />
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--accent)', fontWeight: 600 }}>
                        SERVICE 0{index + 1}
                      </span>
                    </div>

                    <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: '1rem' }}>
                      {service.title}
                    </h2>

                    <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)', lineHeight: 1.6, marginBottom: '1rem' }}>
                      {service.shortDescription}
                    </p>

                    <p style={{ lineHeight: 1.7, marginBottom: '2rem' }}>
                      {service.fullDescription}
                    </p>

                    <h4 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: '0.85rem' }}>
                      Key Capabilities & Deliverables
                    </h4>
                    <div className="deliverables-list">
                      {service.deliverables.map((deliv, idx) => (
                        <div key={idx} className="deliverable-item">
                          <CheckCircle2 size={16} className="deliverable-check" />
                          <span>{deliv}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {service.techStack.map((tech) => (
                        <span key={tech} className="tech-tag" style={{ fontSize: '0.8rem', padding: '0.35rem 0.65rem' }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Execution Process */}
                  <div style={{
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border-subtle)',
                    padding: 'clamp(1.5rem, 2.5vw, 2rem)'
                  }}>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--accent)' }}>
                      Execution Workflow
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                      How we turn your brief into a production milestone:
                    </p>

                    <div className="process-steps-list">
                      {service.process.map((step) => (
                        <div key={step.step} className="process-step-item">
                          <span className="process-step-num">{step.step}</span>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                              {step.title}
                            </div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                              {step.desc}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)' }}>
                      <Button to="/contact" variant="outline" size="sm" fullWidth icon={ArrowRight}>
                        Inquire About {service.title}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container container-narrow">
          <SectionHeading
            badge="Frequently Asked Questions"
            title="Questions & Answers"
            subtitle="Clear insights on how we structure projects, technical delivery, timelines, and collaboration."
            center={true}
          />

          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section">
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, rgba(23, 27, 38, 0.9) 0%, rgba(17, 20, 28, 0.95) 100%)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(2.5rem, 5vw, 4rem)',
            textAlign: 'center',
            maxWidth: '840px',
            marginInline: 'auto'
          }}>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', marginBottom: '1rem' }}>
              Let's tailor a solution for your business.
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '2rem', maxWidth: '600px', marginInline: 'auto' }}>
              Whether you need one specific capability or an end-to-end digital partner, our team is equipped to deliver.
            </p>
            <Button to="/contact" variant="primary" size="lg" icon={ArrowUpRight}>
              Request a Project Consultation
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
