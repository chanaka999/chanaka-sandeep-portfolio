import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Each section loads in when the rocket guide reaches it.
  useEffect(() => {
    const els = document.querySelectorAll('.section-reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen text-[#1c1917] selection:bg-[#d9381e] selection:text-white relative overflow-x-hidden">
      {loading && <Preloader onFinish={() => setLoading(false)} />}

      {/* Golden Gate Sunset Liquid Ambient Light Orbs */}
      <div className="golden-orb-orange" style={{ top: '-100px', left: '16%' }} />
      <div className="golden-orb-amber" style={{ top: '36%', right: '-6%' }} />
      <div className="golden-orb-mist" style={{ bottom: '10%', left: '-6%' }} />
      <div className="aurora-rose" style={{ top: '58%', left: '-8%' }} />
      <div className="aurora-violet" style={{ top: '78%', right: '-10%' }} />

      {/* Main UI Container */}
      <div className="relative z-10">
        <Navbar activeSection={activeSection} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
