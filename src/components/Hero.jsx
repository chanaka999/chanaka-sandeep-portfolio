import React, { useState, useEffect } from 'react';
import { Download, Mail, Layers } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import AntigravityParticles from './AntigravityParticles';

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

  const photoOpacity = Math.max(0, 1 - scrollY / 450);
  const photoTranslate = Math.min(scrollY * 0.25, 120);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col pt-24 pb-10 lg:pt-24 lg:pb-0 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Airy mist veil on first page so Antigravity particles & typography pop cleanly */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 42%, rgba(251, 249, 245, 0.88) 0%, rgba(251, 249, 245, 0.62) 58%, rgba(251, 249, 245, 0.25) 100%)',
        }}
      />

      <AntigravityParticles />

      <div className="relative max-w-7xl mx-auto z-10 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[1fr_auto] gap-6 lg:gap-10 items-stretch flex-1">
          {/* Left: details, left-aligned */}
          <div className="lg:col-span-7 lg:row-start-1 text-left flex flex-col justify-center">
            <div className="px-4 py-2 sm:py-4 sm:px-0">
              {/* Interactive Rotating Role Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full liquid-glass-pill text-xs font-mono text-[#44403c] mb-5 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d9381e] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d9381e] shadow-[0_0_8px_#d9381e]"></span>
                </span>
                <span className="text-[#78716c]">Focus:</span>
                <span key={roleIndex} className="font-semibold text-[#d9381e]">
                  {ROLES[roleIndex]}
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#1c1917] tracking-tight leading-[1.08] mb-4">
                Hi, I'm{' '}
                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#1c1917] via-[#d9381e] to-[#ea580c]">
                  Chanaka Sandeep
                </span>
              </h1>

              {/* Sub-headline */}
              <p className="text-lg sm:text-xl md:text-2xl font-medium text-[#44403c] mb-3 leading-relaxed">
                Industrial Information Technology Undergraduate at{' '}
                <span className="text-[#1c1917] border-b-2 border-[#d9381e] pb-0.5 font-bold">
                  Uva Wellassa University
                </span>
              </p>

              {/* Narrative Lead */}
              <p className="text-sm sm:text-base text-[#78716c] max-w-2xl mb-7 leading-relaxed font-normal">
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
                  className="w-full sm:w-auto liquid-glass-pill hover:bg-white inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-[#1c1917] rounded-full transition-all shadow-sm"
                >
                  <Layers className="w-4 h-4 mr-2 text-[#d9381e]" />
                  <span>View Projects</span>
                </a>

                <a
                  href="#contact"
                  className="w-full sm:w-auto liquid-glass-pill hover:bg-white inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-[#1c1917] rounded-full transition-all shadow-sm"
                >
                  <Mail className="w-4 h-4 mr-2 text-[#d9381e]" />
                  <span>Contact Me</span>
                </a>
              </div>

              {/* Scroll hint — appears after the loading screen, hides once scrolling starts */}
              <a
                href="#about"
                aria-hidden={!scrollHintVisible}
                className="mt-8 inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.25em] text-[#78716c] hover:text-[#d9381e] transition-all duration-700"
                style={{
                  opacity: scrollHintVisible ? 1 : 0,
                  transform: scrollHintVisible ? 'translateY(0)' : 'translateY(8px)',
                  pointerEvents: scrollHintVisible ? 'auto' : 'none',
                }}
              >
                <span>Scroll down to explore</span>
                <svg
                  className="h-4 w-4 animate-bounce text-[#d9381e]"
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

          {/* Right: portrait photo, full height of the hero and flush to its bottom edge — fades out on scroll down */}
          <div className="lg:col-span-5 lg:row-span-2 lg:-mr-8">
            <div
              className="relative aspect-[3/4] lg:aspect-auto lg:h-full overflow-hidden"
              style={{
                opacity: photoOpacity,
                transform: `translateY(-${photoTranslate}px)`,
                pointerEvents: photoOpacity === 0 ? 'none' : 'auto',
              }}
              aria-hidden={photoOpacity === 0}
            >
              <img
                src="/images/chanaka-photo.png"
                alt="Chanaka Sandeep"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Liquid Glass Metric Cards */}
          <div className="lg:col-span-7 lg:row-start-2 grid grid-cols-2 gap-3 pt-1 pb-2 text-left">
            <div className="liquid-glass-card p-3.5 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#d9381e] font-semibold">Academic</span>
                <div className="w-2 h-2 rounded-full bg-[#d9381e]"></div>
              </div>
              <p className="text-sm font-bold text-[#1c1917]">B.Sc. in IIT (Hons)</p>
              <p className="text-xs text-[#78716c]">Uva Wellassa University</p>
            </div>

            <div className="liquid-glass-card p-3.5 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#d9381e] font-semibold">Verification</span>
                <div className="w-2 h-2 rounded-full bg-[#d9381e]"></div>
              </div>
              <p className="text-sm font-bold text-[#1c1917]">Manual QA & BA</p>
              <p className="text-xs text-[#78716c]">Test Case Coverage</p>
            </div>

            <div className="liquid-glass-card p-3.5 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#d9381e] font-semibold">Process</span>
                <div className="w-2 h-2 rounded-full bg-[#d9381e]"></div>
              </div>
              <p className="text-sm font-bold text-[#1c1917]">Agile & Scrum</p>
              <p className="text-xs text-[#78716c]">Sprint Delivery</p>
            </div>

            <div className="liquid-glass-card p-3.5 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#d9381e] font-semibold">Business</span>
                <div className="w-2 h-2 rounded-full bg-[#d9381e]"></div>
              </div>
              <p className="text-sm font-bold text-[#1c1917]">Chanaka Enterprises</p>
              <p className="text-xs text-[#78716c]">Structural Fabrication</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
