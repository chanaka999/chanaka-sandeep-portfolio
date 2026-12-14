import React, { useEffect, useState } from 'react';

export default function Preloader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 2 + Math.random() * 4;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => setFading(true), 250);
          setTimeout(() => onFinish(), 750);
          return 100;
        }
        return next;
      });
    }, 40);
    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050506] transition-opacity duration-500 ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
      aria-label="Loading portfolio"
    >
          <div className="cursor-ring" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="ring-cursor" style={{ transform: `rotate(${i * 30}deg) translateY(-74px)` }} />
            ))}
            <span className="ring-logo"><svg viewBox="0 0 48 48" className="w-16 h-16" aria-label="Terminal Dev logo" role="img"><rect x="3" y="3" width="42" height="42" rx="7" fill="#1b2430" stroke="#3b4a5c" strokeWidth="3" /><rect x="8" y="8" width="32" height="32" rx="4" fill="#0b1220" /><path d="M15 16 L24 24 L15 32" fill="none" stroke="#22ff88" strokeWidth="5" strokeLinecap="square" /><rect x="27" y="30" width="10" height="4" fill="#22ff88" /></svg></span>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <div className="h-[3px] w-52 overflow-hidden rounded-full bg-white/15">
              <div className="preloader-bar h-full rounded-full bg-[#e10600]" style={{ width: `${progress}%` }} />
            </div>
            <span className="font-mono text-sm font-bold text-white">{Math.floor(progress)}%</span>
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.35em] text-[#a79fc0]">Loading</p>
    </div>
  );
}
