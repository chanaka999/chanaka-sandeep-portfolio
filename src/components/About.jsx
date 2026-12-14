import React from 'react';
import { Target, CheckCircle2, Layout, TrendingUp, Cpu, Layers } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section-reveal py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header with macOS Traffic Lights */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]/40 shadow-sm inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]/40 shadow-sm inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]/40 shadow-sm inline-block"></span>
              </div>
              <span className="text-crimson font-mono text-xs uppercase tracking-widest pl-2 border-l border-white/10">
                // 01. Overview
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              About <span className="text-crimson">Me</span>
            </h2>
          </div>
          <p className="text-stealth-400 text-sm font-mono mt-2 sm:mt-0">
            Industrial IT • QA Methodology • Venture Leadership
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Glass Document Narrative */}
          <div className="lg:col-span-12 space-y-6">
            <div className="apple-glass p-8 rounded-3xl border border-white/15 space-y-5 shadow-apple-glass">
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                {personalInfo.about.lead}
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                {personalInfo.about.paragraphs.map((para, i) => (
                  <p key={i} className="text-base text-stealth-300 leading-relaxed font-light">
                    {para}
                  </p>
                ))}
              </div>

              {/* Entrepreneurial Glass Callout */}
              <div className="mt-6 p-5 rounded-2xl bg-white/[0.04] border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-crimson" />
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-crimson/15 text-crimson flex-shrink-0">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-1">
                      The Entrepreneurial Advantage
                    </h4>
                    <p className="text-sm text-stealth-300 leading-relaxed font-light">
                      Operating <span className="text-white font-medium">Chanaka Enterprises</span> (structural metal fabrication)
                      demands blueprint analysis, load-bearing assessments, material cost estimation, and strict deadlines.
                      This real-world accountability shapes my software discipline: zero tolerance for ambiguous specifications and an unrelenting commitment to rock-solid execution.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-3 text-xs font-mono">
                <span className="apple-glass-pill px-3.5 py-1.5 rounded-xl text-white">
                  Degree: B.Sc. in Industrial Information Technology (Hons)
                </span>
                <span className="apple-glass-pill px-3.5 py-1.5 rounded-xl text-crimson-400 border-crimson/30">
                  Uva Wellassa University of Sri Lanka
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: iOS Control Center Style Feature Widgets */}
          <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="apple-glass-card p-5 rounded-2xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-white/10 text-crimson border border-white/15">
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className="text-base font-semibold text-white">IT Project Management</h4>
              </div>
              <p className="text-xs text-stealth-400 leading-relaxed">
                Applying Agile and Scrum principles to organize product backlogs, define sprint scope, track milestones, and eliminate communication friction.
              </p>
            </div>

            <div className="apple-glass-card p-5 rounded-2xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-white/10 text-crimson border border-white/15">
                  <Cpu className="w-5 h-5" />
                </div>
                <h4 className="text-base font-semibold text-white">Business Analysis</h4>
              </div>
              <p className="text-xs text-stealth-400 leading-relaxed">
                Translating unstructured stakeholder requirements into clear functional specs, user journey maps, and data flow diagrams.
              </p>
            </div>

            <div className="apple-glass-card p-5 rounded-2xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-white/10 text-crimson border border-white/15">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h4 className="text-base font-semibold text-white">Manual QA & Testing</h4>
              </div>
              <p className="text-xs text-stealth-400 leading-relaxed">
                Methodical boundary value testing, edge case analysis, functional verification, and defect logging to ensure reliable releases.
              </p>
            </div>

            <div className="apple-glass-card p-5 rounded-2xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-white/10 text-crimson border border-white/15">
                  <Layout className="w-5 h-5" />
                </div>
                <h4 className="text-base font-semibold text-white">UI/UX & Web Development</h4>
              </div>
              <p className="text-xs text-stealth-400 leading-relaxed">
                Creating clean, dark-mode-first, accessible, and fast web experiences using modern React, Tailwind CSS, PHP, and MySQL.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
