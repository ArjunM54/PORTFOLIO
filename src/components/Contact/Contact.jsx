import { useState } from 'react';
import { Mail, Send, CheckCircle } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin, InstagramIcon as Instagram } from '../Icons/SocialIcons';
import gsap from 'gsap';
import { useMagnetic } from '../../hooks/useMagnetic';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusStates, setFocusStates] = useState({ name: false, email: false, subject: false, message: false });

  const btnRef = useMagnetic(0.35);

  const handleFocus = (field) => {
    setFocusStates((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setFocusStates((prev) => ({ ...prev, [field]: false }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out the required fields.');
      return;
    }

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
  };

  const socialLinks = [
    { icon: <Github size={20} />, href: 'https://github.com/ArjunM54', label: 'GitHub' },
    { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/arjun-m-470940354?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
    { icon: <Instagram size={20} />, href: 'https://www.instagram.com/arjun_ventures_?igsi=MWlmZGo4dXM3bWlsNA==', label: 'Instagram' },
  ];

  return (
    <section id="contact" className="portfolio-section contact-section">
      <div className="portfolio-container">
        
        <div style={{ marginBottom: '60px', textAlign: 'center' }}>
          <h2 className="section-title text-gradient">LET&apos;S BUILD SOMETHING.</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Have an idea, custom project request, or direct employment opportunity? I&apos;d love to connect.
          </p>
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
            <form onSubmit={handleSubmit} className="contact-form-content">
              <div className="form-double-col">
                {/* Name */}
                <div className={`form-group ${focusStates.name || formData.name ? 'label-active' : ''}`}>
                  <label htmlFor="name">Full Name <span style={{ color: 'var(--color-accent-purple)' }}>*</span></label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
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
                    required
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
                <label htmlFor="message">Message Payload <span style={{ color: 'var(--color-accent-purple)' }}>*</span></label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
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
                  className="magnetic-btn magnetic-btn-solid"
                  style={{ gap: '10px' }}
                >
                  SEND MESSAGE
                  <Send size={15} />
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
