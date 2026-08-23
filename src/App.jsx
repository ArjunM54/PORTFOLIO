import { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Import Components
import Loader from './components/Loader/Loader';
import Navbar from './components/Navbar/Navbar';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import Toolkit from './components/Toolkit/Toolkit';
import Journey from './components/Journey/Journey';
import Resume from './components/Resume/Resume';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 1. Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth exponential spring
      syncTouch: true,
      infinite: false,
    });

    // 2. Synchronize ScrollTrigger with Lenis
    lenis.on('scroll', ScrollTrigger.update);

    // 3. Connect GSAP ticker to Lenis smooth scroll requestAnimationFrame loop
    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateTicker);
    };
  }, []);

  return (
    <>
      {/* Intro Preloader Screen */}
      {isLoading && <Loader onFinish={() => setIsLoading(false)} />}

      {/* Premium grain noise overlay & background blobs */}
      <div className="noise-grain-shader" />

      {/* Modern custom cursor node */}
      <CustomCursor />

      {/* Floating glass navbar */}
      <Navbar />

      {/* Main layout track */}
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Toolkit />
        <Journey />
        <Resume />
        <Contact />
      </main>

      {/* Footer component */}
      <Footer />
    </>
  );
}
