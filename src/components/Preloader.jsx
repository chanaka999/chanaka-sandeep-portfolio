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
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-[#a79fc0] mb-3">Chanaka Sandeep</p>
          <div className="flex overflow-hidden" aria-hidden="true">
            {'PORTFOLIO'.split('').map((ch, i) => (
              <span key={i} className="preloader-letter" style={{ animationDelay: `${i * 70}ms` }}>{ch}</span>
            ))}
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
