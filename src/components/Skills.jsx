import React, { useState } from 'react';
import { Code, CheckSquare, Wrench, Sparkles, Layers } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filterCategories = [
    { key: 'all', label: 'All Capabilities' },
    { key: 'Tech Skills', label: 'Tech Stack' },
    { key: 'Professional Skills', label: 'QA & Management' },
    { key: 'Other & Leadership', label: 'Entrepreneurship & Engineering' }
  ];

  const filteredData =
    activeFilter === 'all'
      ? skillsData
      : skillsData.filter((group) => group.category === activeFilter);

  return (
    <section id="skills" className="section-reveal py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]/40 shadow-sm inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]/40 shadow-sm inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]/40 shadow-sm inline-block"></span>
              </div>
              <span className="text-crimson font-mono text-xs uppercase tracking-widest pl-2 border-l border-white/10">
                // 02. Skills & Capabilities
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Core <span className="text-crimson">Competencies</span>
            </h2>
          </div>

          {/* iOS Segmented Glass Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mt-4 md:mt-0 p-1.5 rounded-2xl apple-glass border border-white/10">
            {filterCategories.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-3.5 py-1.5 text-xs font-mono font-medium rounded-xl transition-all ${
                  activeFilter === filter.key
                    ? 'bg-crimson text-white shadow-crimson-subtle border border-crimson/50'
                    : 'text-stealth-400 hover:text-white hover:bg-white/15/5'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((group) => (
            <div
              key={group.category}
              className="apple-glass-card p-7 rounded-3xl flex flex-col justify-between shadow-apple-glass relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-white/10 border border-white/15 text-crimson shadow-inner">
                      {group.category === 'Tech Skills' ? (
                        <Code className="w-5 h-5" />
                      ) : group.category === 'Professional Skills' ? (
                        <CheckSquare className="w-5 h-5" />
                      ) : (
                        <Wrench className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white tracking-tight">
                        {group.category}
                      </h3>
                      <p className="text-xs text-stealth-400 font-mono">
                        {group.skills.length} skills listed
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-stealth-400 mb-6 leading-relaxed">
                  {group.description}
                </p>

                {/* Skill Tags */}
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        skill.highlight
                          ? 'bg-crimson/15 border border-crimson/40 text-white shadow-[0_0_12px_rgba(225,29,72,0.18)] hover:bg-crimson/25'
                          : 'apple-glass-pill text-stealth-300 hover:text-white'
                      }`}
                    >
                      {skill.highlight && (
                        <span className="w-1.5 h-1.5 rounded-full bg-crimson shadow-[0_0_6px_#e11d48]" />
                      )}
                      <span>{skill.name}</span>
                      <span className="text-[10px] font-mono text-stealth-400 pl-1 border-l border-white/15">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-stealth-400">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-crimson" /> Production Ready
                </span>
                <span>Industry & Academic Focus</span>
              </div>
            </div>
          ))}
        </div>

        {/* Quality Lifecycle Banner (iOS Notification Style) */}
        <div className="mt-8 p-6 rounded-3xl apple-glass border border-white/15 shadow-apple-glass flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-crimson/20 border border-crimson/30 text-crimson">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                Full-Cycle Quality & Systems Methodology
              </h4>
              <p className="text-xs text-stealth-300">
                SRS Analysis → Wireframing (Figma) → Agile Sprints → React/PHP Implementation → Manual QA & Regression Testing
              </p>
            </div>
          </div>
          <a
            href="#projects"
            className="apple-glass-pill px-4 py-2 text-xs font-mono text-white hover:text-crimson rounded-xl transition-all whitespace-nowrap"
          >
            Explore Projects ↓
          </a>
        </div>

      </div>
    </section>
  );
}
