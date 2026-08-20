import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { toolsData } from '../../data/tools';

export default function Toolkit() {
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [isMobile, setIsMobile] = useState(true);
  const containerRef = useRef(null);

  // Check window size for mobile fallback
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 968);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Set up slow floating animations on desktop
  useEffect(() => {
    if (isMobile) return;

    const cards = containerRef.current.querySelectorAll('.toolkit-floating-card');
    cards.forEach((card, idx) => {
      // Create organic, slow offset paths
      const xOffset = 10 + (idx % 3) * 6;
      const yOffset = 12 + (idx % 2) * 85;
      const rotVal = (idx % 2 === 0 ? 1 : -1) * (2 + (idx % 3) * 0.8);

      const floatTween = gsap.fromTo(card,
        {
          x: card.dataset.x,
          y: card.dataset.y,
          rotation: -rotVal
        },
        {
          x: Number(card.dataset.x) + xOffset,
          y: Number(card.dataset.y) - yOffset,
          rotation: rotVal,
          duration: 5 + (idx % 4) * 1.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );

      // Attach the tween reference directly to DOM node to control on hover
      card._floatTween = floatTween;
    });

    return () => {
      cards.forEach((card) => {
        if (card._floatTween) {
          card._floatTween.kill();
        }
      });
    };
  }, [isMobile]);

  const handleMouseEnter = (e, index) => {
    if (isMobile) return;
    const cardEl = e.currentTarget;
    if (cardEl._floatTween) {
      cardEl._floatTween.pause();
    }

    gsap.to(cardEl, {
      scale: 1.12,
      borderColor: 'var(--color-accent-purple)',
      boxShadow: '0 0 25px rgba(168, 85, 247, 0.25)',
      duration: 0.3,
      ease: 'power2.out',
    });

    setActiveTooltip(index);
  };

  const handleMouseLeave = (e) => {
    if (isMobile) return;
    const cardEl = e.currentTarget;
    if (cardEl._floatTween) {
      cardEl._floatTween.play();
    }

    gsap.to(cardEl, {
      scale: 1.0,
      borderColor: 'rgba(74, 73, 89, 0.2)',
      boxShadow: 'none',
      duration: 0.45,
      ease: 'power2.out',
    });

    setActiveTooltip(null);
  };

  return (
    <section id="toolkit" className="portfolio-section toolkit-section" ref={containerRef}>
      <div className="portfolio-container">
        
        <div style={{ marginBottom: '50px', textAlign: 'center' }}>
          <h2 className="section-title text-gradient">TECHNICAL TOOLKIT</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            My ecosystem of development environments, databases, design tools, and hosting providers.
          </p>
        </div>

        {isMobile ? (
          /* Mobile layout grid */
          <div className="toolkit-mobile-grid">
            {toolsData.map((tool) => (
              <div key={tool.name} className="toolkit-mobile-card glass-panel">
                <div className="tool-circle" />
                <div>
                  <h4 className="tool-name">{tool.name}</h4>
                  <span className="tool-cat">{tool.category}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Desktop layout layout with Orbiting Center Core and absolute positioned nodes */
          <div className="toolkit-orbit-arena">
            
            {/* Core center node */}
            <div className="toolkit-core-center">
              <div className="core-pulse-glowing" />
              <div className="core-inner-ring">
                <span>ECOSYSTEM</span>
              </div>
            </div>

            {/* Orbit cards */}
            {toolsData.map((tool, index) => {
              const isActive = activeTooltip === index;
              return (
                <div
                  key={tool.name}
                  className="toolkit-floating-card glass-panel"
                  data-x={tool.x}
                  data-y={tool.y}
                  style={{
                    width: `${tool.size + 40}px`,
                    zIndex: isActive ? 50 : 10,
                  }}
                  onMouseEnter={(e) => handleMouseEnter(e, index)}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="tool-content">
                    <span className="tool-glow-indicator" />
                    <h4 className="tool-name">{tool.name}</h4>
                    <span className="tool-cat">{tool.category}</span>
                  </div>

                  {isActive && (
                    <div className="tool-hover-bubble">
                      Built-in utility context
                    </div>
                  )}
                </div>
              );
            })}

          </div>
        )}

      </div>
    </section>
  );
}
