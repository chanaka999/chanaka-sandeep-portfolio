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

  return (
    <div className="min-h-screen bg-[#fbf9f5] text-[#1c1917] selection:bg-[#d9381e] selection:text-white relative overflow-x-hidden">
      {loading && <Preloader onFinish={() => setLoading(false)} />}
      {/* Fixed Full-Viewport Portrait Background with Golden Gate Mist Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-no-repeat scale-110 blur-2xl opacity-55"
          style={{ backgroundImage: "url('/images/chanaka-bg.jpg')", backgroundPosition: 'center 20%' }}
        />
        <div
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{ backgroundImage: "url('/images/chanaka-bg.jpg')", backgroundPosition: 'center 14%' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(251, 249, 245, 0.36) 0%, rgba(251, 249, 245, 0.54) 50%, rgba(251, 249, 245, 0.78) 100%)' }}
        />
      </div>

      {/* Golden Gate Sunset Liquid Ambient Light Orbs */}
      <div className="golden-orb-orange" style={{ top: '-100px', left: '16%' }} />
      <div className="golden-orb-amber" style={{ top: '36%', right: '-6%' }} />
      <div className="golden-orb-mist" style={{ bottom: '10%', left: '-6%' }} />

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
