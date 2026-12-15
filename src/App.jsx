import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorBuilder from './components/CursorBuilder';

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
    <div className="min-h-screen text-[#f4f1fa] selection:bg-[#e10600] selection:text-white relative overflow-x-hidden">
      {loading && <Preloader onFinish={() => setLoading(false)} />}
      <CursorBuilder />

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
        <section className="section-reveal py-20 px-4 sm:px-6 lg:px-8 relative border-t border-white/10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-[#f5f5f4]">The work.<br /><span className="text-[#e10600]">The recognition.</span></h2>
              <p className="mt-6 flex items-start gap-3">
                <span className="float-cursor" style={{ position: 'relative', display: 'inline-block', marginTop: '18px' }} />
                <span className="hero-name" style={{ marginBottom: 0 }}>04</span>
                <span className="text-sm text-[#a79fc0] max-w-[180px] mt-4">Real projects built, tested and shipped.</span>
              </p>
            </div>
            <ul className="divide-y divide-white/10 text-left">
                            <li className="py-4 flex justify-between gap-4"><span className="font-semibold text-white">UniAlloc</span><span className="font-mono text-xs text-[#e10600]">WEB APP</span></li>
<li className="py-4 flex justify-between gap-4"><span className="font-semibold text-white">Student Boarding Accommodation Platform</span><span className="font-mono text-xs text-[#e10600]">WEB APP</span></li>
              <li className="py-4 flex justify-between gap-4"><span className="font-semibold text-white">Business Billing &amp; Revenue Tracking App</span><span className="font-mono text-xs text-[#e10600]">BUSINESS</span></li>
              <li className="py-4 flex justify-between gap-4"><span className="font-semibold text-white">Chanaka Enterprises</span><span className="font-mono text-xs text-[#e10600]">VENTURE</span></li>
            </ul>
          </div>
        </section>
                <section className="section-reveal py-20 px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-[#e10600] mb-4">Not just visual, but a way of storytelling.</p>
            <h2 className="text-6xl sm:text-8xl leading-[0.95] text-[#f5f5f4]">From raw.<br /><span className="text-[#e10600]">To real.</span></h2>
          </div>
        </section>
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
