import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Atom, Globe, Cpu, Code2 } from 'lucide-react';
import { useMagnetic } from '../../hooks/useMagnetic';
import profileImg from '../../assets/profile.jpg';
import { GithubIcon as Github, LinkedinIcon as Linkedin, InstagramIcon as Instagram } from '../Icons/SocialIcons';

export default function Hero() {
  const containerRef = useRef(null);
  const headingLinesRef = useRef([]);
  const descRef = useRef(null);
  const actionsRef = useRef(null);
  const avatarRef = useRef(null);
  
  // Magnetic button refs
  const btn1Ref = useMagnetic(0.35);
  const btn2Ref = useMagnetic(0.35);

  // Parallax layers refs
  const layer1Ref = useRef(null);
  const layer2Ref = useRef(null);
  const layer3Ref = useRef(null);
  const layer4Ref = useRef(null);

  useGSAP(() => {
    // Setup initial reveals
    const tl = gsap.timeline();

    tl.fromTo('.hero-bg-layer', 
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1.8, ease: 'power3.out' }
    );

    // Headings line-by-line reveal
    headingLinesRef.current.forEach((lineEl, idx) => {
      if (!lineEl) return;
      tl.fromTo(lineEl,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.0, ease: 'power4.out' },
        `-=${idx === 0 ? 0.7 : 0.85}`
      );
    });

    tl.fromTo(descRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    );

    tl.fromTo(actionsRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    );

    if (avatarRef.current) {
      tl.fromTo(avatarRef.current,
        { opacity: 0, scale: 0.85, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: 'power3.out' },
        '-=0.8'
      );
    }

    // Floating animation for parallax background layers
    gsap.to(layer1Ref.current, {
      y: '+=20',
      x: '-=30',
      rotation: 12,
      duration: 12,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
    
    gsap.to(layer2Ref.current, {
      y: '-=40',
      x: '+=15',
      rotation: -8,
      duration: 16,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    gsap.to(layer3Ref.current, {
      y: '+=30',
      x: '+=20',
      rotation: 6,
      duration: 14,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    gsap.to(layer4Ref.current, {
      y: '-=15',
      x: '-=20',
      rotation: -14,
      duration: 18,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

  }, { scope: containerRef });

  // Mouse Parallax Interaction
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (window.matchMedia('(pointer: coarse)').matches) return; // Ignore on touch/mobile
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      // Calculate distances relative to screen center (-0.5 to 0.5)
      const xPercent = (clientX / innerWidth) - 0.5;
      const yPercent = (clientY / innerHeight) - 0.5;

      gsap.to(layer1Ref.current, {
        x: xPercent * 50,
        y: yPercent * 50,
        duration: 1.0,
        ease: 'power2.out',
        overwrite: 'auto'
      });

      gsap.to(layer2Ref.current, {
        x: xPercent * -75,
        y: yPercent * -75,
        duration: 1.2,
        ease: 'power2.out',
        overwrite: 'auto'
      });

      gsap.to(layer3Ref.current, {
        x: xPercent * 95,
        y: yPercent * 95,
        duration: 1.5,
        ease: 'power2.out',
        overwrite: 'auto'
      });

      gsap.to(layer4Ref.current, {
        x: xPercent * -30,
        y: yPercent * -30,
        duration: 1.1,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const addToHeadingRefs = (el) => {
    if (el && !headingLinesRef.current.includes(el)) {
      headingLinesRef.current.push(el);
    }
  };

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const target = document.querySelector('#projects');
    if (target) {
      const topOffset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="portfolio-section hero-section" ref={containerRef}>
      {/* 3D-inspired Layered Abstract Organic Shapes */}
      <div className="hero-bg-layer hero-blob-container">
        <div ref={layer1Ref} className="hero-shape shape-1" />
        <div ref={layer2Ref} className="hero-shape shape-2" />
        <div ref={layer3Ref} className="hero-shape shape-3" />
        <div ref={layer4Ref} className="hero-shape shape-4" />

        {/* Revolving Background Circle Graphic with Orbiting Dot */}
        <div className="hero-orbit-container">
          <div className="hero-orbit-ring" />
          <div className="orbit-revolving-dot" />
        </div>
      </div>

      <div className="portfolio-container hero-inner">
        <div className="hero-content">

          <h1 className="hero-title text-gradient">
            <div ref={addToHeadingRefs} className="title-line">
              <span className="hero-name-highlight hover-split-letters">
                {'ARJUN M'.split('').map((char, index) => (
                  <span key={index} className="char-span" style={{ '--char-idx': index }}>
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            </div>
          </h1>

          <h3 ref={addToHeadingRefs} className="hero-subheading text-gradient" style={{ fontSize: 'clamp(1.3rem, 2.3vw + 0.7rem, 2.2rem)', fontWeight: 700, margin: '14px 0 20px 0', letterSpacing: '-0.5px' }}>
            ASPIRING AI ENGINEER · MACHINE LEARNING · GENERATIVE AI · RAG
          </h3>

          <div ref={descRef} className="hero-description" style={{ marginTop: '16px' }}>
            <p style={{ fontSize: '1.15rem', color: '#FFEFE6', marginBottom: '8px' }}>
              B.E. Computer Science Engineering student (<strong style={{ color: '#FE9B08' }}>CGPA 8.5</strong>) at Hindusthan College of Engineering and Technology.
            </p>
            <p style={{ fontSize: '1.05rem', color: '#FFEFE6', opacity: 0.9, marginBottom: '16px' }}>
              Building conversational AI chatbots with full RAG pipelines, predictive machine learning models, and real-world client web applications.
            </p>
            <p style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FE9B08', letterSpacing: '1px' }}>
              Concept → Code → Production-Oriented AI.
            </p>
          </div>

          <div ref={actionsRef} className="hero-actions" style={{ marginTop: '36px' }}>
            <div className="button-group">
              <a 
                ref={btn1Ref} 
                href="#projects" 
                className="magnetic-btn magnetic-btn-solid"
                onClick={handleScrollToProjects}
              >
                VIEW MY WORK
              </a>
            </div>
            
            {/* Social Media Connections (Visible only on mobile screens) */}
            <div className="hero-social-links">
              <a
                href="https://github.com/ArjunM54"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="hero-social-btn"
                title="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/arjun-m-470940354?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="hero-social-btn"
                title="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.instagram.com/arjun_ventures_?igsi=MWlmZGo4dXM3bWlsNA=="
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Profile"
                className="hero-social-btn"
                title="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Right-Side 3D Spinning Tech Orbit Sphere & Avatar Visual */}
        <div ref={avatarRef} className="hero-avatar-wrapper hero-3d-orbit-wrapper">
          {/* Ambient Cosmic Core Background Glow */}
          <div className="orbit-core-glow" />

          {/* Concentric 3D Spinning Orbital Rings with Tech Badges */}
          <div className="orbit-3d-system">
            {/* Inner Orbital Ring 1 */}
            <div className="orbit-ring-3d ring-3d-1">
              <div className="orbit-badge-node badge-node-1" title="React">
                <Atom size={20} style={{ color: '#61DAFB' }} />
              </div>
              <div className="orbit-badge-node badge-node-2" title="JavaScript">
                <span style={{ fontWeight: 800, color: '#F7DF1E', fontSize: '13px' }}>JS</span>
              </div>
              <div className="orbit-badge-node badge-node-3" title="Python">
                <Code2 size={18} style={{ color: '#3776AB' }} />
              </div>
            </div>

            {/* Middle Orbital Ring 2 */}
            <div className="orbit-ring-3d ring-3d-2">
              <div className="orbit-badge-node badge-node-4" title="TypeScript">
                <span style={{ fontWeight: 800, color: '#3178C6', fontSize: '13px' }}>TS</span>
              </div>
              <div className="orbit-badge-node badge-node-5" title="AI & ML">
                <Cpu size={20} style={{ color: '#FE9B08' }} />
              </div>
              <div className="orbit-badge-node badge-node-6" title="GitHub">
                <Github size={19} style={{ color: '#FFFFFF' }} />
              </div>
            </div>

            {/* Outer Orbital Ring 3 */}
            <div className="orbit-ring-3d ring-3d-3">
              <div className="orbit-badge-node badge-node-7" title="AWS">
                <span style={{ fontWeight: 800, color: '#FF9900', fontSize: '11px' }}>AWS</span>
              </div>
              <div className="orbit-badge-node badge-node-8" title="Web Dev">
                <Globe size={19} style={{ color: '#FF0C0C' }} />
              </div>
            </div>

            {/* Central Glowing Avatar Core */}
            <div className="avatar-halo-bg" />
            <div className="avatar-glow-ring">
              <div className="avatar-image-container">
                <img src={profileImg} alt="Arjun M" className="hero-avatar-img" />
                <div className="avatar-dark-vignette" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

