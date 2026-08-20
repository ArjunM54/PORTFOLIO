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
    { label: 'Projects Completed', value: 24 },
    { label: 'Technologies Mastered', value: 15 },
    { label: 'Years of Learning', value: 6 },
    { label: 'Happy Clients', value: 12 },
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
        background: `radial-gradient(400px circle at ${x}px ${y}px, rgba(62, 237, 231, 0.35), transparent 80%)`,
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
        background: `radial-gradient(400px circle at ${x}px ${y}px, rgba(62, 237, 231, 0.35), transparent 80%)`,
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
                  background: 'rgba(22, 24, 35, 0.75)',
                  border: '1px solid rgba(62, 237, 231, 0.35)',
                  boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6), 0 0 20px rgba(62, 237, 231, 0.15)',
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

                  <p style={{ fontSize: '15px', lineHeight: 1.7, marginBottom: '16px', color: '#E0F8F7' }}>
                    I&apos;m a Computer Science student and developer who enjoys turning ideas into real digital products.
                  </p>

                  <p style={{ fontSize: '15px', lineHeight: 1.7, marginBottom: '16px', color: '#E0F8F7' }}>
                    I build modern web applications, AI-powered solutions, and interactive digital experiences with a focus on clean design, useful technology, and smooth user experiences.
                  </p>

                  <p style={{ fontSize: '15px', lineHeight: 1.7, marginBottom: '16px', color: '#E0F8F7' }}>
                    I&apos;m constantly exploring new technologies, experimenting with ideas, and learning by building. From developing AI applications to creating websites and solving real-world problems, I enjoy taking an idea from <strong style={{ color: '#3EEDE7' }}>concept → code → product</strong>.
                  </p>

                  <p style={{ fontSize: '15px', lineHeight: 1.7, marginTop: '20px', color: '#E0F8F7', fontStyle: 'italic' }}>
                    For me, development isn&apos;t just about writing code — it&apos;s about <strong style={{ color: '#FFFFFF' }}>building something that matters.</strong>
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
                  background: 'rgba(22, 24, 35, 0.75)',
                  border: '1px solid rgba(62, 237, 231, 0.35)',
                  boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6), 0 0 20px rgba(62, 237, 231, 0.15)',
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
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div className="resume-icon-badge" style={{ width: '56px', height: '56px' }}>
                        <User size={28} style={{ color: '#3EEDE7' }} />
                      </div>
                      <div>
                        <h3 className="text-gradient" style={{ fontSize: '24px', fontWeight: 700 }}>ARJUN M</h3>
                        <p style={{ fontSize: '13px', color: '#E0F8F7', margin: 0, marginTop: '2px', opacity: 0.9 }}>BE Computer Science Student & AI Engineer</p>
                      </div>
                    </div>
                    <span className="tag-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 12px' }}>
                      <span className="badge-dot" style={{ width: '6px', height: '6px' }} />
                      Available
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginTop: '24px' }}>
                    <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '20px', border: '1px solid rgba(62, 237, 231, 0.25)' }}>
                      <div style={{ fontSize: '12px', color: '#E0F8F7', opacity: 0.85, display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Globe size={14} style={{ color: '#3EEDE7' }} /> Location
                      </div>
                      <div style={{ fontSize: '15px', fontWeight: 600, color: '#FFFFFF', marginTop: '6px' }}>India</div>
                    </div>

                    <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '20px', border: '1px solid rgba(62, 237, 231, 0.25)' }}>
                      <div style={{ fontSize: '12px', color: '#E0F8F7', opacity: 0.85, display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Cpu size={14} style={{ color: '#3EEDE7' }} /> Focus
                      </div>
                      <div style={{ fontSize: '15px', fontWeight: 600, color: '#FFFFFF', marginTop: '6px' }}>AI & Machine Learning</div>
                    </div>

                    <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '20px', border: '1px solid rgba(62, 237, 231, 0.25)', gridColumn: 'span 2' }}>
                      <div style={{ fontSize: '12px', color: '#E0F8F7', opacity: 0.85, display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Code2 size={14} style={{ color: '#3EEDE7' }} /> Core Stack
                      </div>
                      <div style={{ fontSize: '14px', fontWeight: 500, color: '#FFFFFF', marginTop: '6px' }}>
                        Python • React • Machine Learning • Web Development • Data Systems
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
