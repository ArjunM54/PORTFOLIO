import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { GraduationCap, School, BookOpen, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

  const educationData = [
    {
      id: 'sslc',
      milestone: 'MILESTONE 01',
      title: 'SSLC',
      subtitle: 'Secondary School Leaving Certificate (10th Standard)',
      institution: 'Sri Ambaals Matric Higher Secondary School, Perambalur',
      year: '2022',
      cardRef: card1Ref,
      icon: School,
      status: 'Completed (2022)',
      description: 'Completed Secondary School Leaving Certificate (SSLC) at Sri Ambaals Matric Higher Secondary School in Perambalur with a strong foundation in core academic disciplines.',
      highlights: ['Sri Ambaals Matric Higher Secondary School', 'Perambalur', 'Foundation Studies'],
    },
    {
      id: 'hsc',
      milestone: 'MILESTONE 02',
      title: 'HSC',
      subtitle: 'Higher Secondary Certificate (12th Standard)',
      institution: 'Sri Ambaals Matric Higher Secondary School, Perambalur',
      year: '2024',
      cardRef: card2Ref,
      icon: BookOpen,
      status: 'Completed (2024)',
      description: 'Completed Higher Secondary Certificate (HSC) at Sri Ambaals Matric Higher Secondary School in Perambalur with a specialized focus on Computer Science and Mathematics.',
      highlights: ['Sri Ambaals Matric Higher Secondary School', 'Computer Science Stream', 'Mathematics & Logic'],
    },
    {
      id: 'be-cse',
      milestone: 'MILESTONE 03',
      title: 'B.E. Computer Science & Engineering',
      subtitle: 'Bachelor of Engineering (CSE)',
      institution: 'Hindusthan College of Engineering and Technology',
      year: '2024 — 2028',
      cardRef: card3Ref,
      icon: GraduationCap,
      status: 'Pursuing (8.5 CGPA)',
      description: 'Currently pursuing Bachelor of Engineering in Computer Science and Engineering at Hindusthan College of Engineering and Technology with an outstanding academic record of 8.5 CGPA.',
      highlights: ['Hindusthan College of Engineering and Technology', '8.5 CGPA', 'Full-Stack & AI Systems'],
    },
  ];

  useGSAP(() => {
    const cards = [card1Ref.current, card2Ref.current, card3Ref.current].filter(Boolean);

    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.25,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  }, { scope: sectionRef });

  return (
    <section id="education" className="portfolio-section education-section" ref={sectionRef}>
      <div className="portfolio-container">

        {/* Section Header */}
        <div className="education-header-wrap" style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="tag-pill" style={{ marginBottom: '14px', padding: '6px 18px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <GraduationCap size={16} style={{ color: '#3EEDE7' }} />
            ACADEMIC ROADMAP
          </span>
          <h2 className="section-title text-gradient" style={{ fontSize: 'clamp(2rem, 3.5vw + 1rem, 3.2rem)', fontWeight: 700 }}>
            EDUCATIONAL QUALIFICATION
          </h2>
          <p className="section-subtitle" style={{ maxWidth: '640px', margin: '12px auto 0', opacity: 0.85 }}>
            A chronological timeline detailing my academic milestones from school studies to Computer Science Engineering.
          </p>
        </div>

        {/* Education Cards Container */}
        <div className="edu-cards-container" style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {educationData.map((item) => {
            const IconComp = item.icon;

            return (
              <div
                key={item.id}
                ref={item.cardRef}
                className="edu-card glass-panel"
                style={{
                  padding: '32px 36px',
                  borderRadius: '24px',
                  background: 'rgba(22, 24, 35, 0.85)',
                  border: '1px solid rgba(62, 237, 231, 0.3)',
                  boxShadow: '0 12px 35px rgba(0, 0, 0, 0.6)',
                  willChange: 'opacity, transform',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div className="resume-icon-badge" style={{ width: '40px', height: '40px', margin: 0 }}>
                      <IconComp size={20} style={{ color: '#3EEDE7' }} />
                    </div>
                    <div>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: '#3EEDE7', letterSpacing: '1px' }}>
                        {item.milestone}
                      </span>
                      <h3 style={{ fontSize: 'clamp(1.15rem, 1.8vw, 1.5rem)', fontWeight: 700, color: '#FFFFFF', margin: 0 }}>
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div>
                    <span className="tag-pill" style={{ fontSize: '12px', padding: '4px 12px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <CheckCircle size={13} style={{ color: '#3EEDE7' }} />
                      {item.status}
                    </span>
                  </div>
                </div>

                <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#3EEDE7', marginBottom: '6px' }}>
                  {item.subtitle}
                </h4>

                <div style={{ fontSize: '13.5px', fontWeight: 600, color: '#FFFFFF', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ opacity: 0.85 }}>🏫</span>
                  {item.institution}
                </div>

                <p style={{ fontSize: '14px', lineHeight: 1.65, color: '#E0F8F7', opacity: 0.9, marginBottom: '18px' }}>
                  {item.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {item.highlights.map((h, hIdx) => (
                    <span
                      key={hIdx}
                      style={{
                        fontSize: '12px',
                        fontWeight: 500,
                        padding: '4px 12px',
                        borderRadius: '12px',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(62, 237, 231, 0.2)',
                        color: '#E0F8F7',
                      }}
                    >
                      {h}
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

