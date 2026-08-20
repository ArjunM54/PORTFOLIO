import { useMagnetic } from '../../hooks/useMagnetic';
import { GithubIcon as Github, LinkedinIcon as Linkedin, InstagramIcon as Instagram } from '../Icons/SocialIcons';

export default function Footer() {
  const btnRef = useMagnetic(0.35);

  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const socialLinks = [
    { icon: <Github size={18} />, href: 'https://github.com/ArjunM54', label: 'GitHub' },
    { icon: <Linkedin size={18} />, href: 'https://www.linkedin.com/in/arjun-m-470940354?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
    { icon: <Instagram size={18} />, href: 'https://www.instagram.com/arjun_ventures_?igsi=MWlmZGo4dXM3bWlsNA==', label: 'Instagram' },
  ];

  return (
    <footer className="footer-panel">
      <div className="portfolio-container footer-inner">
        
        <div className="footer-copyright">
          &copy; {new Date().getFullYear()} ARJUN M. ALL RIGHTS RESERVED.
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              title={link.label}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(24, 5, 5, 0.85)',
                border: '1px solid rgba(254, 155, 8, 0.35)',
                color: '#FFEFE6',
                transition: 'border-color 0.3s ease, color 0.3s ease, transform 0.3s ease, background 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#FE9B08';
                e.currentTarget.style.color = '#FFFFFF';
                e.currentTarget.style.background = 'rgba(255, 12, 12, 0.25)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(254, 155, 8, 0.35)';
                e.currentTarget.style.color = '#FFEFE6';
                e.currentTarget.style.background = 'rgba(24, 5, 5, 0.85)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {link.icon}
            </a>
          ))}
        </div>

        <a 
          ref={btnRef} 
          href="#home" 
          className="back-to-top-anchor"
          onClick={handleScrollTop}
        >
          BACK TO TOP &uarr;
        </a>

      </div>
    </footer>
  );
}

