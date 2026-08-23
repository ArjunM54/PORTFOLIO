import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Atom } from 'lucide-react';
import gsap from 'gsap';
import { useMagnetic } from '../../hooks/useMagnetic';
import { useTheme } from '../../hooks/useTheme';
import { GithubIcon as Github, LinkedinIcon as Linkedin, InstagramIcon as Instagram } from '../Icons/SocialIcons';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { icon: <Linkedin size={18} />, href: 'https://www.linkedin.com/in/arjun-m-470940354?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
    { icon: <Instagram size={18} />, href: 'https://www.instagram.com/arjun_ventures_?igsi=MWlmZGo4dXM3bWlsNA==', label: 'Instagram' },
    { icon: <Github size={18} />, href: 'https://github.com/ArjunM54', label: 'GitHub' },
  ];

  const logoRef = useMagnetic(0.1);

  // Monitor scroll distance to apply shrunken styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor viewport positions for marking active items
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href);
    const sections = sectionIds
      .map((id) => document.querySelector(id))
      .filter(Boolean);

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          setActiveSection(id);
        }
      });
    }, observerOptions);

    sections.forEach((sec) => observer.observe(sec));
    return () => sections.forEach((sec) => observer.unobserve(sec));
  }, []);

  // Smooth scroll handler
  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const topOffset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
    }
  };

  // Animate mobile links on menu open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo(
        '.mobile-menu-item',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.5,
          ease: 'power2.out',
          delay: 0.1,
        }
      );
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <nav className={`navbar-wrapper ${isScrolled ? 'scrolled' : ''}`}>
      {/* Top Cosmic Horizon Arc Glow behind Navbar */}
      <div className="navbar-cosmic-glow" />

      <div className="navbar-container glass-panel navbar-ref-layout">
        {/* Left Side: Animated Atom Icon + Logo */}
        <a
          ref={logoRef}
          href="#home"
          className="navbar-logo navbar-logo-atom"
          onClick={(e) => handleNavClick(e, '#home')}
        >
          <div className="atom-icon-wrap">
            <Atom size={24} className="spinning-atom-icon" />
          </div>
          <span className="logo-text-wrap">
            PORTFOLIO<span style={{ color: 'var(--color-accent-purple)' }}>.</span>
          </span>
        </a>

        {/* Center: Centered Floating Pill Navigation Links */}
        <div className="navbar-center-pill">
          <ul className="navbar-links">
            {navItems.map((item) => {
              const isItemActive = activeSection === item.href.slice(1);
              return (
                <li key={item.label} style={{ position: 'relative' }}>
                  <a
                    href={item.href}
                    className={`navbar-link-item ${isItemActive ? 'active' : ''}`}
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.label}
                    {isItemActive && (
                      <span className="navbar-link-indicator-capsule" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Side: Social Media Icons + Theme Toggle Button */}
        <div className="navbar-right-actions">
          <div className="navbar-social-row">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="navbar-social-badge"
                title={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>

          {/* Theme Toggle Button (Desktop) */}
          <button
            className="theme-toggle-btn desktop-theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="hamburger-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Screen Overlay Menu for Mobile */}
      {isOpen && (
        <div className="mobile-overlay-menu">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="mobile-menu-item"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '28px',
                fontWeight: '600',
                color: activeSection === item.href.slice(1) ? 'var(--color-accent-purple)' : 'var(--color-white)',
              }}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}

          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            style={{ marginTop: '20px', width: '50px', height: '50px' }}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
          </button>
        </div>
      )}
    </nav>
  );
}
