import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { useMagnetic } from '../../hooks/useMagnetic';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Tools', href: '#toolkit' },
    { label: 'Resume', href: '#resume' },
    { label: 'Contact', href: '#contact' },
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
      <div className="navbar-container glass-panel">
        <a
          ref={logoRef}
          href="#home"
          className="navbar-logo"
          onClick={(e) => handleNavClick(e, '#home')}
        >
          ARJUN<span style={{ color: 'var(--color-accent-purple)' }}>.</span>M
        </a>

        {/* Desktop Links */}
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
                    <span className="navbar-link-indicator" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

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
        </div>
      )}
    </nav>
  );
}
