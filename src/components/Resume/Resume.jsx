import { useRef } from 'react';
import { FileText, Download } from 'lucide-react';
import { useMagnetic } from '../../hooks/useMagnetic';

export default function Resume() {
  const containerRef = useRef(null);
  const btn1Ref = useMagnetic(0.35);
  const btn2Ref = useMagnetic(0.35);

  const resumeUrl = `${import.meta.env.BASE_URL}Arjun_M_AI_Engineer_Resume.pdf`;

  return (
    <section id="resume" className="portfolio-section resume-section" ref={containerRef}>
      <div className="portfolio-container">
        
        <div className="resume-glass-card glass-panel">
          {/* Animated/Glowing background elements inside the card boundary */}
          <div className="resume-card-glow-1" />
          <div className="resume-card-glow-2" />

          <div className="resume-icon-badge">
            <FileText size={30} style={{ color: 'var(--color-accent-purple)' }} />
          </div>

          <h2 className="section-title text-gradient" style={{ marginTop: '24px', marginBottom: '16px' }}>
            WANT TO KNOW MORE?
          </h2>
          
          <p className="resume-description-text">
            Take a closer look at my full experience history, detailed projects milestones, technology stacks, and operational workflows.
          </p>

          <div className="resume-actions-wrap">
            <a 
              ref={btn1Ref} 
              href={resumeUrl} 
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-btn magnetic-btn-solid"
            >
              <FileText size={16} style={{ marginRight: '8px' }} />
              VIEW RESUME
            </a>
            
            <a 
              ref={btn2Ref} 
              href={resumeUrl} 
              download="Arjun_M_AI_Engineer_Resume.pdf"
              className="magnetic-btn"
            >
              <Download size={16} style={{ marginRight: '8px' }} />
              DOWNLOAD RESUME
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
