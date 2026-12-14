import React, { useState, useEffect } from 'react';
import { Download, Mail, Layers } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import RocketPhoto from './RocketPhoto';

const ROLES = [
  'IT Project Management',
  'Business Analysis',
  'Manual Quality Assurance',
  'UI/UX & Web Design',
  'Tech Entrepreneurship',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [showScrollHint, setShowScrollHint] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  // Photo fades and drifts up as the user scrolls down, then vanishes.
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // "Scroll down to explore" hint appears once the loading screen finishes.
  useEffect(() => {
    const timer = setTimeout(() => setShowScrollHint(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const scrollHintVisible = showScrollHint && scrollY < 40;


  return (
    <section id="hero" className="relative lg:min-h-[220vh] px-4 sm:px-6 lg:px-8">
      {/* Pinned viewport: hero stays still while the photo crumbles into
          dust and forms the rocket, then the page scrolls on. */}
      <div className="relative min-h-screen lg:min-h-0 lg:sticky lg:top-0 lg:h-screen flex flex-col pt-24 pb-10 lg:pb-0 overflow-hidden">
      {/* Airy mist veil on first page so Antigravity particles & typography pop cleanly */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 42%, rgba(225, 6, 0, 0.14) 0%, rgba(225, 6, 0, 0.05) 58%, rgba(0, 0, 0, 0) 100%)',
        }}
      />


      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <span className="giant-word">PORTFOLIO</span>
      </div>
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <span className="float-cursor" style={{ top: '18%', left: '6%', animationDelay: '0s' }} />
        <span className="float-cursor small" style={{ top: '30%', right: '10%', animationDelay: '1.2s' }} />
        <span className="float-cursor small" style={{ top: '64%', left: '12%', animationDelay: '2s' }} />
        <span className="float-cursor" style={{ top: '72%', right: '16%', animationDelay: '0.6s' }} />
        <span className="sparkle" style={{ top: '24%', left: '42%' }} />
        <span className="sparkle" style={{ top: '58%', right: '6%' }} />
        <span className="sparkle" style={{ top: '80%', left: '34%' }} />
      </div>
      <div className="relative max-w-7xl mx-auto z-10 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[1fr_auto] gap-6 lg:gap-10 items-stretch flex-1">
          {/* Left: details, left-aligned */}
          <div className="lg:col-span-7 lg:row-start-1 text-left flex flex-col justify-center">
            <div className="px-4 py-2 sm:py-4 sm:px-0">
              {/* Interactive Rotating Role Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full liquid-glass-pill text-xs font-mono text-[#cdc6dd] mb-5 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e10600] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e10600] shadow-[0_0_8px_#e10600]"></span>
                </span>
                <span className="text-[#a79fc0]">Focus:</span>
                <span key={roleIndex} className="font-semibold text-[#e10600]">
                  {ROLES[roleIndex]}
                </span>
              </div>

              {/* Main Headline */}
              <p className="script-hello">Hello, I'm</p>
              <h1 className="hero-name">
                Chanaka<br />Sandeep<span className="text-[#e10600]">.</span>
              </h1>

              {/* Sub-headline */}
              <p className="text-lg sm:text-xl md:text-2xl font-medium text-[#cdc6dd] mb-3 leading-relaxed">
                Industrial Information Technology Undergraduate at{' '}
                <span className="text-[#f4f1fa] border-b-2 border-[#e10600] pb-0.5 font-bold">
                  Uva Wellassa University
                </span>
              </p>

              {/* Narrative Lead */}
              <p className="text-sm sm:text-base text-[#a79fc0] max-w-2xl mb-7 leading-relaxed font-normal">
                Bridging software engineering, quality assurance, and real-world structural execution—building reliable digital products and leading practical business operations.
              </p>

              {/* Pill Call to Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center sm:justify-start justify-center gap-3.5">
                <a
                  href={personalInfo.cvUrl}
                  download
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white gate-btn rounded-full shadow-lg"
                >
                  <Download className="w-4 h-4 mr-2" />
                  <span>Download CV</span>
                </a>

                <a
                  href="#projects"
                  className="w-full sm:w-auto liquid-glass-pill hover:bg-white/15 inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-[#f4f1fa] rounded-full transition-all shadow-sm"
                >
                  <Layers className="w-4 h-4 mr-2 text-[#e10600]" />
                  <span>View Projects</span>
                </a>

                <a
                  href="#contact"
                  className="w-full sm:w-auto liquid-glass-pill hover:bg-white/15 inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-[#f4f1fa] rounded-full transition-all shadow-sm"
                >
                  <Mail className="w-4 h-4 mr-2 text-[#e10600]" />
                  <span>Contact Me</span>
                </a>
              </div>

              {/* Scroll hint — appears after the loading screen, hides once scrolling starts */}
              <a
                href="#about"
                aria-hidden={!scrollHintVisible}
                className="mt-8 inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.25em] text-[#a79fc0] hover:text-[#e10600] transition-all duration-700"
                style={{
                  opacity: scrollHintVisible ? 1 : 0,
                  transform: scrollHintVisible ? 'translateY(0)' : 'translateY(8px)',
                  pointerEvents: scrollHintVisible ? 'auto' : 'none',
                }}
              >
                <span>Scroll down to explore</span>
                <svg
                  className="h-4 w-4 animate-bounce text-[#e10600]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: portrait photo, full height of the hero and flush to its bottom edge.
              On scroll it breaks into pieces, forms a paper rocket and flies down. */}
          <div className="lg:col-span-5 lg:row-span-2 lg:-mr-8 relative">
            <RocketPhoto src="/images/chanaka-photo.png" alt="Chanaka Sandeep" />
            <div className="photo-fade" aria-hidden="true" />
          </div>

          {/* Liquid Glass Metric Cards */}
          <div className="lg:col-span-7 lg:row-start-2 grid grid-cols-2 gap-3 pt-1 pb-2 text-left">
            <div className="liquid-glass-card p-3.5 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#e10600] font-semibold">Academic</span>
                <div className="w-2 h-2 rounded-full bg-[#e10600]"></div>
              </div>
              <p className="text-sm font-bold text-[#f4f1fa]">B.Sc. in IIT (Hons)</p>
              <p className="text-xs text-[#a79fc0]">Uva Wellassa University</p>
            </div>

            <div className="liquid-glass-card p-3.5 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#e10600] font-semibold">Verification</span>
                <div className="w-2 h-2 rounded-full bg-[#e10600]"></div>
              </div>
              <p className="text-sm font-bold text-[#f4f1fa]">Manual QA & BA</p>
              <p className="text-xs text-[#a79fc0]">Test Case Coverage</p>
            </div>

            <div className="liquid-glass-card p-3.5 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#e10600] font-semibold">Process</span>
                <div className="w-2 h-2 rounded-full bg-[#e10600]"></div>
              </div>
              <p className="text-sm font-bold text-[#f4f1fa]">Agile & Scrum</p>
              <p className="text-xs text-[#a79fc0]">Sprint Delivery</p>
            </div>

            <div className="liquid-glass-card p-3.5 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#e10600] font-semibold">Business</span>
                <div className="w-2 h-2 rounded-full bg-[#e10600]"></div>
              </div>
              <p className="text-sm font-bold text-[#f4f1fa]">Chanaka Enterprises</p>
              <p className="text-xs text-[#a79fc0]">Structural Fabrication</p>
            </div>
          </div>
        </div>

      </div>
      </div>
    </section>
  );
}
