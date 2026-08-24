import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { User, Code2, Globe, Cpu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);
  
  // Left interactive sliding card refs
  const leftCardBoxRef = useRef(null);
  const leftCardRef = useRef(null);
  const leftCardGlowRef = useRef(null);

  // Right interactive sliding card refs
  const rightCardBoxRef = useRef(null);
  const rightCardRef = useRef(null);
  const rightCardGlowRef = useRef(null);

  // Ref array for counter display spans
  const counterRefs = useRef([]);

  const stats = [
    { label: 'Projects Completed', value: 3 },
    { label: 'Internship Roles', value: 3 },
    { label: 'Academic CGPA', value: 8.5, isFloat: true },
    { label: 'HSC & SSLC Score (%)', value: 80 },
  ];

  useGSAP(() => {
    // Reveal animation for cards and stats
    const mainTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
    });

    mainTl.fromTo('.about-interactive-left-card',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );

    mainTl.fromTo('.about-interactive-right-card',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    );

    // Numerical counter increments
    const statsContainer = containerRef.current.querySelector('.about-stats-grid');
    
    gsap.fromTo(statsContainer.querySelectorAll('.stat-item'),
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: statsContainer,
          start: 'top 80%',
        }
      }
    );

    stats.forEach((stat, index) => {
      const el = counterRefs.current[index];
      if (!el) return;

      const progressObj = { value: 0 };
      
      gsap.to(progressObj, {
        value: stat.value,
        duration: 2.0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: statsContainer,
          start: 'top 80%',
        },
        onUpdate: () => {
          el.textContent = Math.floor(progressObj.value);
        },
      });
    });

  }, { scope: containerRef });

  // Mouse Move Handler for Left Card (Center Fixed, Card Slides Towards Mouse)
  const handleLeftCardMouseMove = (e) => {
    if (!leftCardBoxRef.current || !leftCardRef.current) return;
    
    const rect = leftCardBoxRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const moveX = (x - centerX) * 0.28; 
    const moveY = (y - centerY) * 0.28;
    const rotateX = -(y - centerY) * 0.06;
    const rotateY = (x - centerX) * 0.06;

    gsap.to(leftCardRef.current, {
      x: moveX,
      y: moveY,
      rotateX: rotateX,
      rotateY: rotateY,
      scale: 1.02,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    if (leftCardGlowRef.current) {
      gsap.to(leftCardGlowRef.current, {
        opacity: 1,
        background: `radial-gradient(400px circle at ${x}px ${y}px, rgba(254, 155, 8, 0.35), transparent 80%)`,
        duration: 0.2,
      });
    }
  };

  const handleLeftCardMouseLeave = () => {
    if (!leftCardRef.current) return;
    
    gsap.to(leftCardRef.current, {
      x: 0,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.8,
      ease: 'elastic.out(1, 0.5)',
      overwrite: 'auto',
    });

    if (leftCardGlowRef.current) {
      gsap.to(leftCardGlowRef.current, {
        opacity: 0,
        duration: 0.5,
      });
    }
  };

  // Mouse Move Handler for Right Card (Same Effect: Center Fixed, Card Slides Towards Mouse)
  const handleRightCardMouseMove = (e) => {
    if (!rightCardBoxRef.current || !rightCardRef.current) return;
    
    const rect = rightCardBoxRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const moveX = (x - centerX) * 0.28; 
    const moveY = (y - centerY) * 0.28;
    const rotateX = -(y - centerY) * 0.06;
    const rotateY = (x - centerX) * 0.06;

    gsap.to(rightCardRef.current, {
      x: moveX,
      y: moveY,
      rotateX: rotateX,
      rotateY: rotateY,
      scale: 1.02,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    if (rightCardGlowRef.current) {
      gsap.to(rightCardGlowRef.current, {
        opacity: 1,
        background: `radial-gradient(400px circle at ${x}px ${y}px, rgba(254, 155, 8, 0.35), transparent 80%)`,
        duration: 0.2,
      });
    }
  };

  const handleRightCardMouseLeave = () => {
    if (!rightCardRef.current) return;
    
    gsap.to(rightCardRef.current, {
      x: 0,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.8,
      ease: 'elastic.out(1, 0.5)',
      overwrite: 'auto',
    });

    if (rightCardGlowRef.current) {
      gsap.to(rightCardGlowRef.current, {
        opacity: 0,
        duration: 0.5,
      });
    }
  };

  const addToCounterRefs = (el) => {
    if (el && !counterRefs.current.includes(el)) {
      counterRefs.current.push(el);
    }
  };

  return (
    <section id="about" className="portfolio-section about-section" ref={containerRef}>
      <div className="portfolio-container">

        {/* Layout Wrapper */}
        <div className="about-layout-grid" style={{ marginBottom: '60px' }}>
          
          {/* Left Side Interactive Motion Card */}
          <div className="about-left">
            <div 
              ref={leftCardBoxRef}
              className="about-interactive-left-card"
              onMouseMove={handleLeftCardMouseMove}
              onMouseLeave={handleLeftCardMouseLeave}
              style={{
                position: 'relative',
                perspective: '1000px',
                cursor: 'pointer',
              }}
            >
              <div 
                ref={leftCardRef}
                className="glass-panel"
                style={{
                  position: 'relative',
                  padding: '36px',
                  borderRadius: '32px',
                  background: 'rgba(24, 5, 5, 0.85)',
                  border: '1px solid rgba(254, 155, 8, 0.35)',
                  boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6), 0 0 20px rgba(254, 155, 8, 0.15)',
                  transformStyle: 'preserve-3d',
                  transformOrigin: 'center center',
                  willChange: 'transform',
                }}
              >
                {/* Spotlight Cursor Reflection */}
                <div 
                  ref={leftCardGlowRef}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 'inherit',
                    pointerEvents: 'none',
                    opacity: 0,
                    zIndex: 2,
                  }}
                />

                <div style={{ position: 'relative', zIndex: 3 }}>
                  <h2 className="text-gradient" style={{ fontSize: '30px', fontWeight: 700, marginBottom: '20px' }}>
                    About Me
                  </h2>

                  <p style={{ fontSize: '15px', lineHeight: 1.7, marginBottom: '16px', color: '#FFEFE6' }}>
                    I&apos;m a <strong style={{ color: '#FE9B08' }}>B.E. Computer Science Engineering student (CGPA 8.5)</strong> at Hindusthan College of Engineering and Technology, Coimbatore (2024 – 2028), passionate about Artificial Intelligence, Machine Learning, and Web Development.
                  </p>

                  <p style={{ fontSize: '15px', lineHeight: 1.7, marginBottom: '16px', color: '#FFEFE6' }}>
                    Through hands-on internships at <strong style={{ color: '#FFFFFF' }}>CORIZO</strong> in Data Science, AI, and Web Development, I have built intelligent systems including <strong style={{ color: '#FE9B08' }}>Gima AI</strong> (a document Q&A chatbot using a full RAG pipeline), a <strong style={{ color: '#FE9B08' }}>Semiconductor Pass/Fail ML model</strong>, and production client websites.
                  </p>

                  <p style={{ fontSize: '15px', lineHeight: 1.7, marginBottom: '16px', color: '#FFEFE6' }}>
                    I bridge applied AI development with real-world website delivery — aiming to grow as an AI Engineer building production-oriented, intelligent software systems from <strong style={{ color: '#FE9B08' }}>concept → code → deployment</strong>.
                  </p>

                  <p style={{ fontSize: '15px', lineHeight: 1.7, marginTop: '20px', color: '#FFEFE6', fontStyle: 'italic' }}>
                    &ldquo;Combining applied AI development with real-world client website delivery.&rdquo;
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* Right Side Interactive Motion Card (Same Slide/Tilt Motion Effect) */}
          <div className="about-right">
            <div 
              ref={rightCardBoxRef}
              className="about-interactive-right-card"
              onMouseMove={handleRightCardMouseMove}
              onMouseLeave={handleRightCardMouseLeave}
              style={{
                position: 'relative',
                perspective: '1000px',
                cursor: 'pointer',
              }}
            >
              <div 
                ref={rightCardRef}
                className="glass-panel"
                style={{
                  position: 'relative',
                  padding: '36px',
                  borderRadius: '32px',
                  background: 'rgba(24, 5, 5, 0.85)',
                  border: '1px solid rgba(254, 155, 8, 0.35)',
                  boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6), 0 0 20px rgba(254, 155, 8, 0.15)',
                  transformStyle: 'preserve-3d',
                  transformOrigin: 'center center',
                  willChange: 'transform',
                }}
              >
                {/* Spotlight Cursor Reflection */}
                <div 
                  ref={rightCardGlowRef}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 'inherit',
                    pointerEvents: 'none',
                    opacity: 0,
                    zIndex: 2,
                  }}
                />

                <div style={{ position: 'relative', zIndex: 3 }}>
                  <div className="about-profile-header" style={{ marginBottom: '24px' }}>
                    <div className="about-profile-user">
                      <div className="resume-icon-badge" style={{ width: '50px', height: '50px', flexShrink: 0, margin: 0 }}>
                        <User size={26} style={{ color: '#FE9B08' }} />
                      </div>
                      <div>
                        <h3 className="text-gradient" style={{ fontSize: 'clamp(1.15rem, 2.2vw, 1.5rem)', fontWeight: 700, margin: 0, whiteSpace: 'nowrap' }}>ARJUN M</h3>
                        <p style={{ fontSize: '12.5px', color: '#FFEFE6', margin: 0, marginTop: '2px', opacity: 0.9 }}>B.E. CSE (CGPA 8.5) & Aspiring AI Engineer</p>
                      </div>
                    </div>
                    <span className="tag-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 12px', flexShrink: 0 }}>
                      <span className="badge-dot" style={{ width: '6px', height: '6px' }} />
                      Available
                    </span>
                  </div>

                  <div className="about-details-grid" style={{ marginTop: '24px' }}>
                    <div className="about-detail-item">
                      <div style={{ fontSize: '12px', color: '#FFEFE6', opacity: 0.85, display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Globe size={14} style={{ color: '#FE9B08' }} /> Education
                      </div>
                      <div style={{ fontSize: '13.5px', fontWeight: 600, color: '#FFFFFF', marginTop: '6px' }}>B.E. CSE (2024 - 2028)</div>
                    </div>

                    <div className="about-detail-item">
                      <div style={{ fontSize: '12px', color: '#FFEFE6', opacity: 0.85, display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Cpu size={14} style={{ color: '#FE9B08' }} /> Focus Area
                      </div>
                      <div style={{ fontSize: '13.5px', fontWeight: 600, color: '#FFFFFF', marginTop: '6px' }}>AI, ML & RAG Pipelines</div>
                    </div>

                    <div className="about-detail-item about-detail-full">
                      <div style={{ fontSize: '12px', color: '#FFEFE6', opacity: 0.85, display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Code2 size={14} style={{ color: '#FE9B08' }} /> Core Technologies
                      </div>
                      <div style={{ fontSize: '13.5px', fontWeight: 500, color: '#FFFFFF', marginTop: '6px', lineHeight: 1.5 }}>
                        Python • Machine Learning • Generative AI & RAG • Streamlit • React • JavaScript • C / Java
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Dynamic Statistics Grid with Interactive Hover */}
        <div className="about-stats-grid">
          {stats.map((stat, i) => (
            <div key={stat.label} className="stat-item glass-panel glow-hover">
              <div className="stat-number-wrapper">
                <span 
                  ref={addToCounterRefs} 
                  className="stat-number text-gradient"
                >
                  0
                </span>
                <span className="stat-plus text-gradient">+</span>
              </div>
              <p className="stat-title">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
