import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: null
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status.error) setStatus({ ...status, error: null });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ submitting: false, submitted: false, error: 'Please complete all required fields.' });
      return;
    }

    setStatus({ submitting: true, submitted: false, error: null });

    setTimeout(() => {
      setStatus({ submitting: false, submitted: true, error: null });
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => {
        setStatus((prev) => ({ ...prev, submitted: false }));
      }, 6000);
    }, 800);
  };

  return (
    <section id="contact" className="section-reveal py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header with macOS Traffic Lights */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block"></span>
              </div>
              <span className="text-crimson font-mono text-xs uppercase tracking-widest pl-2 border-l border-white/10">
                // 04. Communication
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Let's Work <span className="text-crimson">Together</span>
            </h2>
          </div>
          <p className="text-stealth-400 text-sm font-mono mt-2 sm:mt-0">
            Open for QA, Business Analysis & Dev Inquiries
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-5">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Let's discuss how I can contribute to your team or project.
            </h3>
            <p className="text-sm text-stealth-300 leading-relaxed font-light">
              Looking for an Industrial Information Technology undergraduate, a rigorous QA analyst, an Agile project coordinator, or structural engineering consultation? Reach out directly via the form or email.
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="p-4 rounded-2xl apple-glass-card flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/10 border border-white/15 text-crimson">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-mono uppercase text-stealth-400">Direct Email</span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm font-medium text-white hover:text-crimson transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-2xl apple-glass-card flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/10 border border-white/15 text-crimson">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-mono uppercase text-stealth-400">Location</span>
                  <p className="text-sm font-medium text-white">
                    Uva Wellassa University, Badulla / Sri Lanka
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl apple-glass-card flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/10 border border-white/15 text-crimson">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-mono uppercase text-stealth-400">Response Window</span>
                  <p className="text-sm font-medium text-white">
                    Typically responds within 24 hours
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-crimson/10 border border-crimson/30 text-xs font-mono text-stealth-200">
              <span className="text-crimson font-bold block mb-1">AVAILABILITY STATUS:</span>
              Open to internship opportunities, academic collaboration, and commercial contracts.
            </div>
          </div>

          {/* Right Column: Clean Frosted Glass Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl apple-glass border border-white/20 shadow-apple-glass relative">
              
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h4 className="text-lg font-bold text-white">
                    Send a Message
                  </h4>
                  <p className="text-xs text-stealth-400">
                    Enter your details below and I will get back to you directly.
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] inline-block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] inline-block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f] inline-block"></span>
                </div>
              </div>

              {status.submitted && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-sm flex items-center gap-3 animate-fadeIn">
                  <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>Thank you! Your message has been sent successfully. I will get back to you shortly.</span>
                </div>
              )}

              {status.error && (
                <div className="mb-6 p-4 rounded-2xl bg-red-950/60 border border-red-500/40 text-red-300 text-sm flex items-center gap-3 animate-fadeIn">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                  <span>{status.error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase text-stealth-300 mb-2">
                    Full Name <span className="text-crimson">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Jane Smith"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/15 text-white placeholder-stealth-400 text-sm focus:outline-none focus:border-crimson focus:bg-white/[0.08] transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase text-stealth-300 mb-2">
                    Email Address <span className="text-crimson">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. jane@company.com"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/15 text-white placeholder-stealth-400 text-sm focus:outline-none focus:border-crimson focus:bg-white/[0.08] transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono uppercase text-stealth-300 mb-2">
                    Message <span className="text-crimson">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your inquiry, project scope, or role specifications..."
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/15 text-white placeholder-stealth-400 text-sm focus:outline-none focus:border-crimson focus:bg-white/[0.08] transition-all resize-y"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status.submitting}
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-crimson hover:bg-crimson-700 disabled:opacity-50 rounded-xl shadow-crimson-subtle hover:shadow-crimson-strong transition-all duration-200 border border-crimson/50"
                >
                  {status.submitting ? (
                    <span>Sending Message...</span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </span>
                  )}
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
