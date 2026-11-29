import React, { useState } from 'react';
import { Mail, MapPin, Clock, Send, AlertCircle, CheckCircle2, Info, ShieldAlert, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    projectType: 'Website Development',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState(null); // 'simulated-success' | null

  const MAX_MESSAGE_LENGTH = 800;

  const validate = () => {
    const errs = {};

    if (!formData.fullName.trim()) {
      errs.fullName = "Full name is required.";
    } else if (formData.fullName.trim().length < 2) {
      errs.fullName = "Full name must be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      errs.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      errs.subject = "Subject is required.";
    } else if (formData.subject.trim().length < 3) {
      errs.subject = "Subject must be at least 3 characters.";
    }

    if (!formData.message.trim()) {
      errs.message = "Message is required.";
    } else if (formData.message.trim().length < 15) {
      errs.message = "Please provide at least 15 characters describing your project.";
    } else if (formData.message.length > MAX_MESSAGE_LENGTH) {
      errs.message = `Message must not exceed ${MAX_MESSAGE_LENGTH} characters.`;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear field-specific error as user types
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Realistic processing delay for demo form verification
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedState('simulated-success');
    }, 1000);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      subject: '',
      projectType: 'Website Development',
      message: ''
    });
    setErrors({});
    setSubmittedState(null);
  };

  return (
    <>
      <SEO
        title="Contact V GROUP — Start a Conversation"
        description="Tell us about your idea, project, or challenge. Connect with V GROUP for web development, UI/UX design, and digital solutions."
      />

      {/* Hero / Header */}
      <section className="section" style={{ paddingTop: 'clamp(4rem, 8vw, 6rem)', paddingBottom: 'clamp(2.5rem, 5vw, 3.5rem)' }}>
        <div className="container">
          <div style={{ maxWidth: '820px' }}>
            <div className="badge">
              <span className="badge-dot" aria-hidden="true" />
              <span>Contact Us</span>
            </div>
            <h1 style={{ marginBottom: '1.25rem', lineHeight: 1.15 }}>
              Let's build something<br />
              <span className="gradient-text-accent">meaningful.</span>
            </h1>
            <p style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              Tell us about your idea, project, or challenge. We'd love to hear from you and explore how we can collaborate.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="contact-layout-grid">
            {/* Left: Contact Info & Demo Notice */}
            <div>
              <div className="contact-info-card" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>
                  Agency Information
                </h3>

                <div className="contact-detail-row">
                  <div className="contact-detail-icon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="contact-detail-title">Electronic Inquiry</div>
                    <div className="contact-detail-value">demo@vgroup.agency</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Demonstration Email Address</div>
                  </div>
                </div>

                <div className="contact-detail-row">
                  <div className="contact-detail-icon">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="contact-detail-title">Studio Location</div>
                    <div className="contact-detail-value">Virtual Studio / Concept HQ</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Distributed Global Operations</div>
                  </div>
                </div>

                <div className="contact-detail-row" style={{ marginBottom: 0 }}>
                  <div className="contact-detail-icon">
                    <Clock size={20} />
                  </div>
                  <div>
                    <div className="contact-detail-title">Consultation Hours</div>
                    <div className="contact-detail-value">Mon – Fri: 09:00 – 18:00 UTC</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Typical response within 24h</div>
                  </div>
                </div>
              </div>

              {/* Explicit Demo Environment Disclaimer */}
              <div className="footer-disclaimer-card" style={{
                background: 'rgba(23, 27, 38, 0.8)',
                borderColor: 'rgba(167, 139, 250, 0.25)',
                padding: '1.25rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)', marginBottom: '0.4rem' }}>
                  <ShieldAlert size={18} />
                  <strong>Demonstration Environment Notice</strong>
                </div>
                <p style={{ fontSize: '0.825rem', lineHeight: 1.5, margin: 0, color: 'var(--text-secondary)' }}>
                  This website operates in a standalone frontend demonstration mode. Submitted messages are validated on the client side; however, because an external email delivery API or live production mail server is not configured in this demo build, messages are not actually dispatched to an external inbox.
                </p>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="contact-form-card">
              <h2 style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>Send an Inquiry</h2>
              <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
                Fill out the form below to test our client-side validation and interactive state handling.
              </p>

              {/* Status Notice after submission */}
              {submittedState === 'simulated-success' && (
                <div className="form-alert form-alert-success" role="alert" style={{ flexDirection: 'column' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontWeight: 700, fontSize: '1rem' }}>
                    <CheckCircle2 size={20} />
                    <span>Form Validation & Processing Succeeded!</span>
                  </div>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.875rem', color: '#D1FAE5' }}>
                    <strong>Note:</strong> As this is a demonstration environment without a connected SMTP or mailing service, your message has been processed and logged locally on your device only. In a production deployment, this form triggers an API route connected to SendGrid, Resend, or AWS SES.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn btn-outline btn-sm"
                    style={{ marginTop: '0.75rem', alignSelf: 'flex-start', color: '#10B981', borderColor: 'rgba(16, 185, 129, 0.4)' }}
                  >
                    Reset Form
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                {/* Full Name */}
                <div className="form-group">
                  <label htmlFor="fullName" className="form-label">
                    Full Name <span className="required-indicator" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className={`form-input ${errors.fullName ? 'input-error' : ''}`}
                    placeholder="e.g. Alex Morgan"
                    value={formData.fullName}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={!!errors.fullName}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    disabled={isSubmitting}
                  />
                  {errors.fullName && (
                    <div id="fullName-error" className="form-error-msg">
                      <AlertCircle size={14} />
                      <span>{errors.fullName}</span>
                    </div>
                  )}
                </div>

                {/* Email Address */}
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email Address <span className="required-indicator" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                    placeholder="e.g. alex@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <div id="email-error" className="form-error-msg">
                      <AlertCircle size={14} />
                      <span>{errors.email}</span>
                    </div>
                  )}
                </div>

                {/* Grid row: Project Type & Subject */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  {/* Project Type */}
                  <div className="form-group">
                    <label htmlFor="projectType" className="form-label">
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      className="form-select"
                      value={formData.projectType}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    >
                      <option value="Website Development">Website Development</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="Branding & Identity">Branding & Identity</option>
                      <option value="Digital Solutions">Digital Solutions</option>
                      <option value="Full Package Consultation">Full Package Consultation</option>
                    </select>
                  </div>

                  {/* Subject */}
                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">
                      Subject <span className="required-indicator" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      className={`form-input ${errors.subject ? 'input-error' : ''}`}
                      placeholder="e.g. New Platform Relaunch"
                      value={formData.subject}
                      onChange={handleChange}
                      aria-required="true"
                      aria-invalid={!!errors.subject}
                      aria-describedby={errors.subject ? "subject-error" : undefined}
                      disabled={isSubmitting}
                    />
                    {errors.subject && (
                      <div id="subject-error" className="form-error-msg">
                        <AlertCircle size={14} />
                        <span>{errors.subject}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Message Field */}
                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Project Details & Challenge <span className="required-indicator" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className={`form-textarea ${errors.message ? 'input-error' : ''}`}
                    placeholder="Tell us about your objectives, estimated timeline, requirements, or any questions you have..."
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={MAX_MESSAGE_LENGTH}
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : "message-counter"}
                    disabled={isSubmitting}
                  />
                  <div className="form-helper-row">
                    {errors.message ? (
                      <div id="message-error" className="form-error-msg">
                        <AlertCircle size={14} />
                        <span>{errors.message}</span>
                      </div>
                    ) : <span />}
                    <span id="message-counter" className="char-counter">
                      {formData.message.length}/{MAX_MESSAGE_LENGTH} characters
                    </span>
                  </div>
                </div>

                {/* Submit Action */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={isSubmitting}
                  icon={Send}
                >
                  {isSubmitting ? "Validating & Submitting..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
