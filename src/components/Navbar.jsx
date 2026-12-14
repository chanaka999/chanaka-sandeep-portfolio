import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, ChevronRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Navbar({ activeSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-3 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 transition-all duration-300">
      <div className="max-w-6xl mx-auto">
        <div
          className={`rounded-2xl transition-all duration-300 px-4 sm:px-6 h-16 flex items-center justify-between ${
            scrolled
              ? 'apple-glass-nav border border-white/15 shadow-2xl shadow-black/60'
              : 'apple-glass border border-white/10 shadow-lg'
          }`}
        >
          {/* Logo / Monogram */}
          <a
            href="#hero"
            className="group flex items-center space-x-3 text-white focus:outline-none"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 border border-white/20 shadow-inner group-hover:border-crimson/60 transition-colors">
              <span className="font-mono text-sm font-bold tracking-wider text-white group-hover:text-crimson-400 transition-colors">
                <svg viewBox="0 0 48 48" className="w-9 h-9" aria-label="Terminal Dev logo" role="img">
                                  <rect x="3" y="3" width="42" height="42" rx="7" fill="#1b2430" stroke="#3b4a5c" strokeWidth="3" />
                                  <rect x="8" y="8" width="32" height="32" rx="4" fill="#0b1220" />
                                  <path d="M15 16 L24 24 L15 32" fill="none" stroke="#22ff88" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
                                  <rect x="27" y="30" width="10" height="4" fill="#22ff88" />
                                </svg>
              </span>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-crimson rounded-full animate-ping opacity-75"></span>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-crimson rounded-full shadow-sm"></span>
            </div>
            <div className="hidden sm:block text-left">
              <span className="block text-sm font-semibold tracking-tight text-white group-hover:text-crimson-400 transition-colors">
                Chanaka Sandeep
              </span>
              <span className="block text-[11px] font-mono text-stealth-400">
                Industrial IT • UWU
              </span>
            </div>
          </a>

          {/* Desktop Nav Links (iOS Segmented / Glass Style) */}
          <div className="hidden md:flex items-center space-x-1 p-1 rounded-xl bg-black/20 border border-white/5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.name.toLowerCase();
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 rounded-lg ${
                    isActive
                      ? 'text-white bg-white/15 shadow-sm border border-white/15 font-semibold'
                      : 'text-stealth-300 hover:text-white hover:bg-white/15/[0.06]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-0.5 bg-crimson rounded-full shadow-[0_0_8px_#e11d48]" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={personalInfo.cvUrl}
              download
              className="apple-glass-pill inline-flex items-center px-3.5 py-1.5 text-xs font-mono font-medium text-white hover:text-crimson transition-all rounded-lg"
            >
              <FileText className="w-3.5 h-3.5 mr-1.5 text-crimson-400" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white bg-crimson hover:bg-crimson-700 rounded-lg shadow-crimson-subtle hover:shadow-crimson-strong transition-all duration-200 border border-crimson/50"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center space-x-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2 rounded-xl apple-glass-pill text-stealth-300 hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5 text-crimson" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Glass Drawer */}
        {isOpen && (
          <div className="mt-2 sm:hidden apple-glass rounded-2xl p-4 space-y-2 animate-fadeIn border border-white/20 shadow-2xl">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-stealth-200 hover:text-white hover:bg-white/15/10 transition-all"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-crimson opacity-80" />
              </a>
            ))}
            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <a
                href={personalInfo.cvUrl}
                download
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center w-full px-4 py-2.5 text-xs font-mono text-white apple-glass-pill rounded-xl"
              >
                <FileText className="w-4 h-4 mr-2 text-crimson" />
                Download CV
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
