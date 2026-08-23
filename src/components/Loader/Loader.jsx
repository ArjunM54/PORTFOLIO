import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const loaderRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    // Lock body scrolling while loader is active
    document.body.style.overflow = 'hidden';

    // Animate fill progress for the name from 0 to 100%
    const counterObj = { val: 0 };
    const tween = gsap.to(counterObj, {
      val: 100,
      duration: 2.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        setProgress(counterObj.val);
      },
      onComplete: () => {
        // Smooth curtain exit animation when water fill completes
        const tl = gsap.timeline({
          delay: 0.25,
          onComplete: () => {
            document.body.style.overflow = 'unset';
            if (onFinish) onFinish();
          },
        });

        tl.to(contentRef.current, {
          scale: 1.04,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.in',
        })
        .to(
          loaderRef.current,
          {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
            duration: 0.95,
            ease: 'power4.inOut',
          },
          '-=0.3'
        );
      },
    });

    return () => {
      tween.kill();
      document.body.style.overflow = 'unset';
    };
  }, [onFinish]);

  // Calculate vertical liquid level for the name "Arjun M" (y range 150 to -30)
  const liquidY = 150 - (progress / 100) * 180;

  return (
    <div
      ref={loaderRef}
      className="portfolio-loader"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 999999,
        background: '#0a0202',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        willChange: 'clip-path',
      }}
    >
      {/* Keyframe Styles for Wave Motion */}
      <style>{`
        @keyframes liquidWaveFlow {
          0% {
            transform: translateX(0px);
          }
          100% {
            transform: translateX(-400px);
          }
        }
        .animated-water-wave {
          animation: liquidWaveFlow 2.6s linear infinite;
        }
      `}</style>

      {/* Ambient Background Radial Glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, rgba(254, 155, 8, 0.04) 50%, transparent 70%)',
          filter: 'blur(100px)',
          pointerEvents: 'none',
        }}
      />

      {/* Main Center Content Container */}
      <div
        ref={contentRef}
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          padding: '0 20px',
        }}
      >
        <svg
          viewBox="0 0 800 230"
          style={{
            width: '90vw',
            maxWidth: '800px',
            height: 'auto',
            overflow: 'visible',
          }}
        >
          <defs>
            {/* Water Mask for "Arjun." */}
            <mask id="arjunWaterMask">
              <text
                x="405"
                y="110"
                textAnchor="end"
                fontFamily="var(--font-heading), 'Syne', 'Outfit', sans-serif"
                fontSize="105"
                fontWeight="900"
                letterSpacing="3"
                fill="#FFFFFF"
              >
                Arjun.
              </text>
            </mask>

            {/* Water Mask for "M" */}
            <mask id="mWaterMask">
              <text
                x="425"
                y="110"
                textAnchor="start"
                fontFamily="var(--font-heading), 'Syne', 'Outfit', sans-serif"
                fontSize="105"
                fontWeight="900"
                letterSpacing="3"
                fill="#FFFFFF"
              >
                M
              </text>
            </mask>

            {/* Soft White Glow Filter */}
            <filter id="whiteGlowFilter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ===== 1. NAME: "Arjun." (WHITE Water Liquid Load) ===== */}
          <g mask="url(#arjunWaterMask)">
            {/* Translucent background contour before liquid level reaches */}
            <rect x="0" y="0" width="100%" height="100%" fill="rgba(255, 255, 255, 0.12)" />

            {/* Rising White Water */}
            <g
              style={{
                transform: `translateY(${liquidY}px)`,
                transition: 'transform 0.06s linear',
              }}
            >
              <path
                className="animated-water-wave"
                d="M 0 0 Q 100 -14, 200 0 T 400 0 T 600 0 T 800 0 T 1000 0 T 1200 0 T 1400 0 L 1400 350 L 0 350 Z"
                fill="#FFFFFF"
                filter="url(#whiteGlowFilter)"
              />
            </g>
          </g>

          {/* White Outline for Arjun. */}
          <text
            x="405"
            y="110"
            textAnchor="end"
            fontFamily="var(--font-heading), 'Syne', 'Outfit', sans-serif"
            fontSize="105"
            fontWeight="900"
            letterSpacing="3"
            fill="none"
            stroke="rgba(255, 255, 255, 0.35)"
            strokeWidth="2"
            pointerEvents="none"
          >
            Arjun.
          </text>

          {/* ===== 2. NAME: "M" (BLACK Water Liquid Load) ===== */}
          <g mask="url(#mWaterMask)">
            {/* Solid White base so rising black liquid inside M is clear & high-contrast */}
            <rect x="0" y="0" width="100%" height="100%" fill="#FFFFFF" />

            {/* Rising Black Water */}
            <g
              style={{
                transform: `translateY(${liquidY}px)`,
                transition: 'transform 0.06s linear',
              }}
            >
              <path
                className="animated-water-wave"
                d="M 0 0 Q 100 -14, 200 0 T 400 0 T 600 0 T 800 0 T 1000 0 T 1200 0 T 1400 0 L 1400 350 L 0 350 Z"
                fill="#0a0202"
              />
            </g>
          </g>

          {/* Crisp White Outer Border for M */}
          <text
            x="425"
            y="110"
            textAnchor="start"
            fontFamily="var(--font-heading), 'Syne', 'Outfit', sans-serif"
            fontSize="105"
            fontWeight="900"
            letterSpacing="3"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            pointerEvents="none"
          >
            M
          </text>

          {/* ===== 3. STATIC "portfolio" TEXT (NO WATER LOAD, DIRECTLY CENTERED BELOW) ===== */}
          <text
            x="400"
            y="190"
            textAnchor="middle"
            fontFamily="var(--font-heading), 'Syne', 'Outfit', sans-serif"
            fontSize="28"
            fontWeight="700"
            letterSpacing="18"
            fill="#FFFFFF"
            opacity="0.8"
          >
            portfolio
          </text>
        </svg>
      </div>
    </div>
  );
}
