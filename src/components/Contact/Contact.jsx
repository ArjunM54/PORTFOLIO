import { useState } from 'react';
import { Mail, Phone, Send, CheckCircle } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin, InstagramIcon as Instagram } from '../Icons/SocialIcons';
import gsap from 'gsap';
import { useMagnetic } from '../../hooks/useMagnetic';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [focusStates, setFocusStates] = useState({ name: false, email: false, subject: false, message: false });

  const btnRef = useMagnetic(0.35);

  const [isSending, setIsSending] = useState(false);

  const handleFocus = (field) => {
    setFocusStates((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setFocusStates((prev) => ({ ...prev, [field]: false }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please fill in all required fields (Full Name, Email, and Message).');
      return;
    }

    setErrorMsg('');
    setIsSending(true);

    const recipientEmail = import.meta.env.VITE_CONTACT_EMAIL || 'arjunventures54@gmail.com';

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || `New Contact Form Message from ${formData.name}`,
          message: formData.message,
          _subject: `[Portfolio Contact] ${formData.subject || `Message from ${formData.name}`}`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const data = await response.json();

      if (response.ok && (data.success === 'true' || data.success === true)) {
        // Wrap submission reveal in GSAP transitions
        gsap.to('.contact-form-content', {
          opacity: 0,
          y: -20,
          duration: 0.45,
          onComplete: () => {
            setIsSubmitted(true);
            setTimeout(() => {
              gsap.fromTo('.success-banner-overlay',
                { opacity: 0, scale: 0.92, y: 20 },
                { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)' }
              );
            }, 20);
          }
        });
      } else {
        setErrorMsg(data.message || 'Unable to send message at this time. Please try emailing directly.');
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      setErrorMsg('Network error. Please check your internet connection or email directly to arjunventures54@gmail.com');
    } finally {
      setIsSending(false);
    }
  };

  const socialLinks = [
    { icon: <Github size={20} />, href: 'https://github.com/ArjunM54', label: 'GitHub' },
    { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/arjun-m-470940354?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
    { icon: <Instagram size={20} />, href: 'https://www.instagram.com/arjun_ventures_?igsi=MWlmZGo4dXM3bWlsNA==', label: 'Instagram' },
  ];

  return (
    <section id="contact" className="portfolio-section contact-section">
      <div className="portfolio-container">
        
        <div style={{ marginBottom: '40px', textAlign: 'center' }}>
          <h2 className="section-title text-gradient">LET&apos;S BUILD SOMETHING.</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Have an idea, custom project request, or direct employment opportunity? I&apos;d love to connect.
          </p>
        </div>

        {/* Contact Info Direct Cards */}
        <div className="contact-info-cards" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          maxWidth: '820px',
          margin: '0 auto 40px auto'
        }}>
          <a
            href="mailto:arjunventures54@gmail.com"
            className="contact-info-card glass-panel"
            style={{
              padding: '24px 28px',
              borderRadius: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
              background: 'rgba(24, 5, 5, 0.85)',
              border: '1px solid rgba(254, 155, 8, 0.35)',
              textDecoration: 'none',
              transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease'
            }}
          >
            <div className="resume-icon-badge" style={{ width: '48px', height: '48px', margin: 0, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: 'rgba(254, 155, 8, 0.12)', border: '1px solid rgba(254, 155, 8, 0.4)' }}>
              <Mail size={22} style={{ color: '#FE9B08' }} />
            </div>
            <div style={{ overflow: 'hidden' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#FE9B08', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>
                EMAIL ME
              </span>
              <span style={{ fontSize: '15px', fontWeight: 600, color: '#FFFFFF', wordBreak: 'break-all', display: 'block' }}>
                arjunventures54@gmail.com
              </span>
            </div>
          </a>

          <a
            href="tel:+916383639118"
            className="contact-info-card glass-panel"
            style={{
              padding: '24px 28px',
              borderRadius: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
              background: 'rgba(24, 5, 5, 0.85)',
              border: '1px solid rgba(254, 155, 8, 0.35)',
              textDecoration: 'none',
              transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease'
            }}
          >
            <div className="resume-icon-badge" style={{ width: '48px', height: '48px', margin: 0, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: 'rgba(254, 155, 8, 0.12)', border: '1px solid rgba(254, 155, 8, 0.4)' }}>
              <Phone size={22} style={{ color: '#FE9B08' }} />
            </div>
            <div>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#FE9B08', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>
                CALL / WHATSAPP
              </span>
              <span style={{ fontSize: '15px', fontWeight: 600, color: '#FFFFFF', display: 'block' }}>
                +91 6383639118
              </span>
            </div>
          </a>
        </div>

        <div className="contact-layout-box glass-panel">
          <div className="contact-glow-blur" />

          {isSubmitted ? (
            /* Success confirmation screen */
            <div className="success-banner-overlay">
              <div className="success-icon-wrap">
                <CheckCircle size={64} style={{ color: '#10B981' }} />
              </div>
              <h3 className="success-headline text-gradient">MESSAGE TRANSMITTED.</h3>
              <p className="success-message">
                Thank you for reaching out, {formData.name}! Your message reaches my inbox directly and I will reply as soon as possible.
              </p>
            </div>
          ) : (
            /* Standard Interactive Form contents */
            <form onSubmit={handleSubmit} noValidate className="contact-form-content">
              {errorMsg && (
                <div style={{
                  padding: '12px 18px',
                  borderRadius: '12px',
                  background: 'rgba(255, 12, 12, 0.15)',
                  border: '1px solid rgba(255, 12, 12, 0.4)',
                  color: '#FFEFE6',
                  fontSize: '13.5px',
                  fontWeight: 600,
                  marginBottom: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <span style={{ color: '#FF0C0C' }}>⚠️</span>
                  {errorMsg}
                </div>
              )}

              <div className="form-double-col">
                {/* Name */}
                <div className={`form-group ${focusStates.name || formData.name ? 'label-active' : ''}`}>
                  <label htmlFor="name">Full Name <span style={{ color: 'var(--color-accent-purple)' }}>*</span></label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => handleFocus('name')}
                    onBlur={() => handleBlur('name')}
                    autoComplete="name"
                  />
                </div>

                {/* Email */}
                <div className={`form-group ${focusStates.email || formData.email ? 'label-active' : ''}`}>
                  <label htmlFor="email">Email Address <span style={{ color: 'var(--color-accent-purple)' }}>*</span></label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => handleFocus('email')}
                    onBlur={() => handleBlur('email')}
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className={`form-group ${focusStates.subject || formData.subject ? 'label-active' : ''}`} style={{ marginTop: '28px' }}>
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  onFocus={() => handleFocus('subject')}
                  onBlur={() => handleBlur('subject')}
                />
              </div>

              {/* Message */}
              <div className={`form-group ${focusStates.message || formData.message ? 'label-active' : ''}`} style={{ marginTop: '28px' }}>
                <label htmlFor="message" style={{ whiteSpace: 'nowrap' }}>Message <span style={{ color: 'var(--color-accent-purple)' }}>*</span></label>
                <textarea
                  id="message"
                  name="message"
                  rows={1}
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus('message')}
                  onBlur={() => handleBlur('message')}
                />
              </div>

              <div className="form-submit-wrap" style={{ marginTop: '36px' }}>
                <button
                  ref={btnRef}
                  type="submit"
                  disabled={isSending}
                  className="magnetic-btn magnetic-btn-solid"
                  style={{ gap: '10px', opacity: isSending ? 0.65 : 1, cursor: isSending ? 'wait' : 'pointer' }}
                >
                  {isSending ? 'TRANSMITTING...' : 'SEND MESSAGE'}
                  <Send size={15} className={isSending ? 'spin-anim' : ''} />
                </button>
              </div>
            </form>
          )}

          {/* Social connections panel */}
          <div className="contact-socials-drawer">
            <span className="drawer-heading-label">CONNECT CHANNELS</span>
            <div className="socials-badge-row">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="social-badge-icon"
                  target="_blank"
                  rel="noreferrer"
                  title={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
