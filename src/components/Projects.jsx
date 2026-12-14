import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, X, Building2, Smartphone, Home } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const getProjectIcon = (id) => {
    switch (id) {
      case 'boarding-platform':
        return <Home className="w-5 h-5 text-crimson" />;
      case 'billing-app':
        return <Smartphone className="w-5 h-5 text-crimson" />;
      default:
        return <Building2 className="w-5 h-5 text-crimson" />;
    }
  };

  return (
    <section id="projects" className="section-reveal py-24 px-4 sm:px-6 lg:px-8 relative">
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
                // 03. Portfolio
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Featured <span className="text-crimson">Projects</span>
            </h2>
          </div>
          <p className="text-stealth-400 text-sm font-mono mt-2 sm:mt-0">
            Engineered Platforms & Field Operations
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="apple-glass-card rounded-3xl flex flex-col justify-between overflow-hidden group shadow-apple-glass"
            >
              <div className="p-6 sm:p-7">
                {/* macOS Window Title Bar */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f] inline-block"></span>
                  </div>
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full apple-glass-pill text-crimson-400 border border-crimson/30">
                    {project.status.split('/')[0]}
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-white/10 border border-white/15 text-crimson group-hover:bg-crimson group-hover:text-white transition-colors">
                    {getProjectIcon(project.id)}
                  </div>
                  <span className="text-xs font-mono uppercase tracking-wider text-stealth-400">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-crimson-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-crimson mb-4">
                  {project.subtitle}
                </p>

                <p className="text-sm text-stealth-300 mb-6 leading-relaxed font-light">
                  {project.description}
                </p>

                {/* Problem Solved Glass Box */}
                <div className="mb-6 p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-xs">
                  <span className="font-semibold text-white block mb-1">
                    Problem & Practical Impact:
                  </span>
                  <p className="text-stealth-400 leading-normal font-light">
                    {project.problemSolved}
                  </p>
                </div>

                {/* Key Deliverables */}
                <div className="space-y-2 mb-6">
                  <span className="text-xs font-mono uppercase tracking-wider text-stealth-400 block mb-2">
                    Key Deliverables:
                  </span>
                  {project.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-stealth-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-crimson flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Bottom Dock */}
              <div className="px-6 pb-6 pt-4 border-t border-white/10 bg-black/20 mt-auto">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[11px] font-mono apple-glass-pill rounded-lg text-stealth-300 group-hover:border-crimson/40 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-stealth-400">
                    Role: <span className="text-white">{project.role.split(',')[0]}</span>
                  </span>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="apple-glass-pill px-3 py-1.5 rounded-xl inline-flex items-center text-xs font-semibold text-crimson-400 hover:text-white transition-colors"
                  >
                    <span>Specifications</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Details (macOS Sheet / Window Style) */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xl animate-fadeIn">
            <div className="relative w-full max-w-2xl apple-glass border border-white/25 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
              
              {/* macOS Sheet Title Bar */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block"></span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-xl apple-glass-pill text-stealth-400 hover:text-white hover:border-crimson"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-2 text-crimson font-mono text-xs uppercase tracking-wider mb-2">
                <span>{selectedProject.category}</span>
                <span>•</span>
                <span>{selectedProject.status}</span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-1">
                {selectedProject.title}
              </h3>
              <p className="text-sm font-mono text-crimson mb-6">
                {selectedProject.subtitle}
              </p>

              <div className="space-y-6 text-sm text-stealth-300">
                <div>
                  <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-2">
                    Executive Overview
                  </h4>
                  <p className="leading-relaxed font-light">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                  <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-2">
                    Problem & Practical Solution
                  </h4>
                  <p className="text-stealth-300 leading-relaxed font-light">
                    {selectedProject.problemSolved}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-3">
                    Functional Scope & Features
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-crimson flex-shrink-0 mt-0.5" />
                        <span className="font-light">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-2">
                    Leadership & Responsibilities
                  </h4>
                  <p className="text-white font-medium">
                    {selectedProject.role}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-2">
                    Technologies & Methodologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-mono apple-glass-pill rounded-xl text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-crimson hover:bg-crimson-700 rounded-xl transition-colors border border-crimson/50 shadow-crimson-subtle"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
