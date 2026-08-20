import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ExternalLink } from 'lucide-react';
import { GithubIcon as Github } from '../Icons/SocialIcons';
import { projectsData } from '../../data/projects';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const triggerRef = useRef(null);
  const scrollSectionRef = useRef(null);

  useGSAP(() => {
    // GSAP MatchMedia for responsive animation configurations
    const mm = gsap.matchMedia();

    mm.add('(min-width: 969px)', () => {
      // Horizontal scrolling Timeline for desktop
      const scrollWidth = scrollSectionRef.current.scrollWidth;
      const getScrollAmount = () => -(scrollWidth - window.innerWidth + 80);

      const pinTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          pin: true,
          scrub: 0.8,
          start: 'top top',
          end: () => `+=${scrollSectionRef.current.scrollWidth - window.innerWidth + 120}`,
          invalidateOnRefresh: true,
        },
      });

      pinTimeline.to(scrollSectionRef.current, {
        x: getScrollAmount,
        ease: 'none',
      });

      // 3D Rotation animation as cards slide through horizontal viewport
      const cardWrappers = scrollSectionRef.current.querySelectorAll('.project-card-wrapper');
      cardWrappers.forEach((card) => {
        gsap.fromTo(card,
          { rotateY: -22, rotateZ: -2, scale: 0.9, opacity: 0.8 },
          {
            rotateY: 22,
            rotateZ: 2,
            scale: 0.9,
            opacity: 0.8,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: pinTimeline,
              start: 'left right',
              end: 'right left',
              scrub: 0.8,
            }
          }
        );
      });

      return () => {
        pinTimeline.kill();
      };
    });

    // Mobile layout: Simple entrance stagger reveal
    mm.add('(max-width: 968px)', () => {
      const cards = scrollSectionRef.current.querySelectorAll('.project-card');
      
      gsap.fromTo(cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: scrollSectionRef.current,
            start: 'top 85%',
          }
        }
      );
    });

  }, { scope: triggerRef });

  // 3D Card tilt event handlers
  const handleMouseMove = (e, cardEl) => {
    if (!cardEl || window.matchMedia('(pointer: coarse)').matches) return;

    const rect = cardEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate rotation (-0.5 to 0.5) and map to max 8 degrees
    const rotateY = ((x / rect.width) - 0.5) * 8;
    const rotateX = -((y / rect.height) - 0.5) * 8;

    gsap.to(cardEl, {
      rotateY,
      rotateX,
      transformPerspective: 1000,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    // Custom gradient position for custom glow element
    cardEl.style.setProperty('--mouse-x', `${x}px`);
    cardEl.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleMouseLeave = (cardEl) => {
    if (!cardEl) return;
    
    gsap.to(cardEl, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'elastic.out(1.1, 0.4)',
      overwrite: 'auto',
    });
  };

  return (
    <div ref={triggerRef}>
      <section id="projects" className="projects-pin-wrapper">
        <div className="projects-sticky-viewport">
          
          <div className="portfolio-container projects-intro-container">
            <div className="projects-header-left">
              <h2 className="section-title text-gradient">PROJECTS</h2>
              <p className="section-subtitle">
                A design-driven selection of software, intelligence nodes, and web frameworks.
              </p>
            </div>
          </div>

          {/* Cards Track Strip */}
          <div className="projects-scroll-track" ref={scrollSectionRef}>
            {projectsData.map((project) => (
              <div 
                key={project.id} 
                className="project-card-wrapper"
                style={{ perspective: '1200px' }}
              >
                <div 
                  className="project-card glass-card-interactive"
                  onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                  onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
                >
                  {/* Image container with slow zoom effect */}
                  <div className="project-card-image-box">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="project-image visual-zoom-target"
                      loading="lazy"
                    />
                    <div className="category-overlay-tag">{project.category}</div>
                  </div>

                  {/* Info contents card styling */}
                  <div className="project-card-details">
                    <h3 className="project-card-title">{project.title}</h3>
                    
                    <p className="project-card-dec">{project.description}</p>
                    
                    <div className="project-card-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag-pill">{tag}</span>
                      ))}
                    </div>

                    <div className="project-card-actions">
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="project-action-link"
                        title="View GitHub Repository"
                      >
                        <Github size={18} />
                        <span>Code</span>
                      </a>
                      <a 
                        href={project.live} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="project-action-link"
                        title="Launch Project"
                      >
                        <ExternalLink size={18} />
                        <span>Demo</span>
                      </a>
                    </div>
                  </div>

                  {/* Gradient overlay for mouse glow */}
                  <div className="card-glow-reflection" />

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
