import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Custom React hook to create a smooth, elastic magnetic hover effect using GSAP.
 * @param {number} strength - Coefficient determining how strongly the element follows the cursor (default: 0.3).
 * @returns {React.RefObject} - Ref to apply to the target element.
 */
export function useMagnetic(strength = 0.3) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = el.getBoundingClientRect();
      
      // Calculate mouse offset from the center of the element
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);

      // Smoothly animate the element in the direction of the cursor
      gsap.to(el, {
        x: x * strength,
        y: y * strength,
        duration: 0.5,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    const handleMouseLeave = () => {
      // Elastic return to center when cursor exits bounds
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'elastic.out(1, 0.4)',
        overwrite: 'auto',
      });
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
      gsap.killTweensOf(el);
    };
  }, [strength]);

  return ref;
}
