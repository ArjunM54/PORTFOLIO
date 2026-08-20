import { useState, useRef } from 'react';
import gsap from 'gsap';
import { skillsData } from '../../data/skills';
import { useMagnetic } from '../../hooks/useMagnetic';

function SkillPill({ name, tooltip }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const pillRef = useMagnetic(0.2);
  const tooltipRef = useRef(null);

  const handleMouseEnter = () => {
    setShowTooltip(true);
    // Instant micro-fade for tooltips
    setTimeout(() => {
      if (tooltipRef.current) {
        gsap.fromTo(tooltipRef.current,
          { opacity: 0, y: 8, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: 'power2.out' }
        );
      }
    }, 10);
  };

  const handleMouseLeave = () => {
    if (tooltipRef.current) {
      gsap.to(tooltipRef.current, {
        opacity: 0,
        y: 6,
        scale: 0.95,
        duration: 0.15,
        onComplete: () => setShowTooltip(false)
      });
    } else {
      setShowTooltip(false);
    }
  };

  return (
    <div 
      className="skill-pill-container"
      onMouseEnter={handleMouseEnter} 
      onMouseLeave={handleMouseLeave}
    >
      <button 
        ref={pillRef} 
        className="skill-pill"
        type="button"
      >
        {name}
      </button>
      {showTooltip && (
        <div ref={tooltipRef} className="skill-tooltip">
          {tooltip}
          <div className="tooltip-arrow" />
        </div>
      )}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="portfolio-section skills-section">
      <div className="portfolio-container">
        
        <div style={{ marginBottom: '50px' }}>
          <h2 className="section-title text-gradient">WHAT I WORK WITH</h2>
          <p className="section-subtitle">
            A categorised overview of the programming languages, systems, and layers I specialize in.
          </p>
        </div>

        <div className="skills-grid">
          {Object.entries(skillsData).map(([category, list]) => (
            <div key={category} className="skills-category-group glass-panel">
              <h3 className="category-title">{category}</h3>
              <div className="skills-pill-wrap">
                {list.map((skill) => (
                  <SkillPill key={skill.name} name={skill.name} tooltip={skill.tooltip} />
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
