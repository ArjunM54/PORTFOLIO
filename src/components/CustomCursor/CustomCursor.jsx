import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const [hoverText, setHoverText] = useState('');

  useEffect(() => {
    // Disable custom cursor on touch/mobile devices
    const touchCheck = window.matchMedia('(pointer: coarse)').matches;
    setIsTouchDevice(touchCheck);
    if (touchCheck) return;

    setIsVisible(true);

    const onMouseMove = (e) => {
      const { clientX, clientY } = e;
      
      // Center dot snaps instantly or with very small duration
      gsap.to(dotRef.current, {
        x: clientX,
        y: clientY,
        duration: 0.08,
        overwrite: 'auto'
      });

      // Outer ring follows with larger duration to create a smooth trailing effect
      gsap.to(ringRef.current, {
        x: clientX,
        y: clientY,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      const expandable = target.closest('a, button, select, input, textarea, .magnetic-btn, .interactive-toggle');
      const projectCard = target.closest('.project-card');
      const visualImage = target.closest('.visual-zoom-target');

      if (projectCard) {
        gsap.to(ringRef.current, {
          width: 80,
          height: 80,
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          borderColor: 'rgba(255, 255, 255, 0.7)',
          duration: 0.3,
        });
        setHoverText('VIEW');
      } else if (visualImage) {
        gsap.to(ringRef.current, {
          width: 70,
          height: 70,
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          borderColor: 'rgba(255, 255, 255, 0.8)',
          duration: 0.3,
        });
        setHoverText('ZOOM');
      } else if (expandable) {
        gsap.to(ringRef.current, {
          width: 50,
          height: 50,
          borderColor: 'var(--color-accent-purple)',
          backgroundColor: 'rgba(168, 85, 247, 0.08)',
          duration: 0.3,
        });
        gsap.to(dotRef.current, {
          scale: 0.5,
          backgroundColor: 'var(--color-accent-purple)',
          duration: 0.3,
        });
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      if (!target) return;

      const expandable = target.closest('a, button, select, input, textarea, .magnetic-btn, .interactive-toggle');
      const projectCard = target.closest('.project-card');
      const visualImage = target.closest('.visual-zoom-target');

      if (projectCard || visualImage || expandable) {
        gsap.to(ringRef.current, {
          width: 32,
          height: 32,
          backgroundColor: 'transparent',
          borderColor: 'rgba(255, 255, 255, 0.5)',
          duration: 0.3,
        });
        gsap.to(dotRef.current, {
          scale: 1,
          backgroundColor: 'var(--color-white)',
          duration: 0.3,
        });
        setHoverText('');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          backgroundColor: 'var(--color-white)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 32,
          height: 32,
          border: '1px solid rgba(255, 255, 255, 0.5)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99998,
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-white)',
          fontSize: '10px',
          fontWeight: 600,
          letterSpacing: '1px',
          fontFamily: 'var(--font-body)',
        }}
      >
        {hoverText}
      </div>
    </>
  );
}
