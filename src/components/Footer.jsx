import React from 'react';
import { Github, Linkedin, Mail, ArrowUp, Phone, Instagram, MessageCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 text-stealth-400 py-12 px-4 sm:px-6 lg:px-8">
            <p className="footer-giant" aria-hidden="true">MAKE IT FEEL REAL</p>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Monogram */}
        <div className="flex items-center space-x-3 text-left">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-white/10 border border-white/20 text-crimson font-mono font-bold text-sm">
            <svg viewBox="0 0 48 48" className="w-9 h-9" aria-label="Terminal Dev logo" role="img">
                              <rect x="3" y="3" width="42" height="42" rx="7" fill="#1b2430" stroke="#3b4a5c" strokeWidth="3" />
                              <rect x="8" y="8" width="32" height="32" rx="4" fill="#0b1220" />
                              <path d="M15 16 L24 24 L15 32" fill="none" stroke="#22ff88" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
                              <rect x="27" y="30" width="10" height="4" fill="#22ff88" />
                            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              {personalInfo.name}
            </p>
            <p className="text-xs font-mono text-stealth-400">
              {personalInfo.institution}
            </p>
          </div>
        </div>

        {/* Social Link Placeholders (Apple Dock Icon Style) */}
        <div className="flex items-center space-x-3 p-1.5 rounded-2xl apple-glass border border-white/15 shadow-inner">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-xl text-stealth-300 hover:text-white hover:bg-white/15/15 hover:border-crimson transition-all duration-200"
          >
            <Linkedin className="w-5 h-5" />
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-xl text-stealth-300 hover:text-white hover:bg-white/15/15 hover:border-crimson transition-all duration-200"
          >
            <Github className="w-5 h-5" />
          </a>

          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Send Email"
            className="p-2.5 rounded-xl text-stealth-300 hover:text-white hover:bg-white/15/15 hover:border-crimson transition-all duration-200"
          >
            <Mail className="w-5 h-5" />
          </a>

          <a
            href={personalInfo.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-2.5 rounded-xl text-stealth-300 hover:text-white hover:bg-white/15/15 hover:border-crimson transition-all duration-200"
          >
            <Instagram className="w-5 h-5" />
          </a>

          <a
            href={`tel:${personalInfo.phone}`}
            aria-label="Call"
            className="p-2.5 rounded-xl text-stealth-300 hover:text-white hover:bg-white/15/15 hover:border-crimson transition-all duration-200"
          >
            <Phone className="w-5 h-5" />
          </a>

          <a
            href="https://wa.me/94711151218"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="p-2.5 rounded-xl text-stealth-300 hover:text-white hover:bg-white/15/15 hover:border-crimson transition-all duration-200"
          >
            <MessageCircle className="w-5 h-5" />
          </a>

          <button
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="p-2.5 rounded-xl text-stealth-300 hover:text-white hover:bg-white/15/15 transition-all duration-200 border-l border-white/10 ml-1"
          >
            <ArrowUp className="w-5 h-5 text-crimson" />
          </button>
        </div>

        {/* Copyright */}
        <div className="text-xs font-mono text-stealth-400 text-center md:text-right">
          <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
          <p className="mt-0.5 text-stealth-400">Crafted with React, Tailwind & Apple Glass Aesthetics</p>
        </div>

      </div>
    </footer>
  );
}
