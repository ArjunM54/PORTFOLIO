import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MapPin, Trophy, Sparkles, Briefcase, BookOpen, ArrowRight, Milestone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  cardsRef.current = [];
  const addToCardsRef = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const steps = [
    {
      step: '01',
      year: '2026',
      title: 'AETHERIS INTEL NODES',
      subtitle: 'Principal System Lead',
      description: 'Architecting decentralized agent nodes for modular workflow parsing and local neural memory retrieval.',
      tags: ['Decentralized AI', 'Agent Architecture', 'Neural Memory'],
      icon: Sparkles,
      status: 'Current Focus',
    },
    {
      step: '02',
      year: '2025',
      title: 'NEXUS GLOBAL HACKATHON',
      subtitle: 'First Place Winner — AI Tracks',
      description: 'Engineered an autonomous visual compiler generating clean CSS grids from rough scribbles in 24 hours.',
      tags: ['1st Place Winner', 'Autonomous Compiler', 'AI Innovation'],
      icon: Trophy,
      status: 'Award Won',
    },
    {
      step: '03',
      year: '2024',
      title: 'CREATIVE FREELANCE',
      subtitle: 'Interactive Design & Development',
      description: 'Partnered with digital design agencies globally to deliver motion-rich, high-performance portfolios and landing pages.',
      tags: ['UI/UX Motion', 'GSAP & React', 'Client Delivery'],
      icon: Briefcase,
      status: 'Milestone Completed',
    },
    {
      step: '04',
      year: '2023',
      title: 'ACADEMIC STUDIES',
      subtitle: 'Computer Science Research',
      description: 'Focused studies on compiler optimizations, relational database scaling, and machine learning structures.',
      tags: ['Data Structures', 'Compilers', 'Algorithms'],
      icon: BookOpen,
      status: 'Foundational Phase',
    },
  ];

  useGSAP(() => {
    if (!cardsRef.current.length) return;

    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.18,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section id="journey" className="portfolio-section journey-section" ref={containerRef}>
      <div className="portfolio-container">
        
        {/* Section Header */}
        <div style={{ marginBottom: '60px', textAlign: 'center' }}>
          <span className="tag-pill" style={{ marginBottom: '14px', padding: '6px 18px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <Milestone size={16} style={{ color: '#3EEDE7' }} />
            CAREER & MILESTONE ROADMAP
          </span>
          <h2 className="section-title text-gradient" style={{ fontSize: 'clamp(2rem, 3.5vw + 1rem, 3.2rem)', fontWeight: 700 }}>
            THE ROADMAP
          </h2>
          <p className="section-subtitle" style={{ maxWidth: '640px', margin: '12px auto 0', opacity: 0.85 }}>
            A strategic roadmap detailing my professional trajectory, hackathon victories, and academic milestones.
          </p>
        </div>

        {/* Roadmap Grid Layout */}
        <div 
          className="roadmap-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px',
            maxWidth: '1100px',
            margin: '0 auto',
          }}
        >
          {steps.map((item) => {
            const IconComp = item.icon;

            return (
              <div 
                key={item.title}
                ref={addToCardsRef}
                className="roadmap-card glass-panel"
                style={{
                  padding: '32px',
                  borderRadius: '24px',
                  background: 'rgba(22, 24, 35, 0.85)',
                  border: '1px solid rgba(62, 237, 231, 0.25)',
                  boxShadow: '0 12px 35px rgba(0, 0, 0, 0.5)',
                  display: 'flex',
                  flexDirection: 'column',
                  justify: 'space-between',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                  willChange: 'transform, opacity',
                }}
              >
                {/* Subtle Card Glow Header Accent */}
                <div 
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: 'linear-gradient(90deg, #3EEDE7 0%, rgba(62, 237, 231, 0) 100%)',
                  }}
                />

                <div>
                  {/* Top Bar: Step Counter, Icon Badge & Year Pill */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span 
                        style={{ 
                          fontSize: '13px', 
                          fontWeight: 800, 
                          color: '#3EEDE7', 
                          background: 'rgba(62, 237, 231, 0.12)', 
                          padding: '4px 10px', 
                          borderRadius: '8px',
                          letterSpacing: '1px',
                        }}
                      >
                        STEP {item.step}
                      </span>
                      <div className="resume-icon-badge" style={{ width: '36px', height: '36px', margin: 0 }}>
                        <IconComp size={18} style={{ color: '#3EEDE7' }} />
                      </div>
                    </div>

                    <span className="tag-pill" style={{ fontSize: '12px', padding: '4px 12px' }}>
                      {item.year}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '6px' }}>
                    {item.title}
                  </h3>
                  <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#3EEDE7', marginBottom: '14px' }}>
                    {item.subtitle}
                  </h4>

                  {/* Description */}
                  <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#E0F8F7', opacity: 0.9, marginBottom: '20px' }}>
                    {item.description}
                  </p>
                </div>

                {/* Tags List */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        fontSize: '12px',
                        fontWeight: 500,
                        padding: '4px 10px',
                        borderRadius: '10px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(62, 237, 231, 0.2)',
                        color: '#E0F8F7',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

