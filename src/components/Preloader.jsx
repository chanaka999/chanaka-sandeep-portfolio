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
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#fbf9f5] transition-opacity duration-500 ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
      aria-label="Loading portfolio"
    >
      {/* Rotating dashed ring with </> mark, like the reference loading screen */}
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg
          className="preloader-ring absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            stroke="#1c1917"
            strokeWidth="3"
            strokeDasharray="5 7"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute left-[18%] top-[12%] h-2 w-2 rounded-full bg-[#d9381e]" />
        <span className="absolute bottom-[14%] left-[10%] h-2 w-2 rounded-full bg-[#d9381e]" />
        <span className="absolute bottom-[18%] right-[12%] h-2 w-2 rounded-full bg-[#d9381e]" />
        <span className="font-mono text-2xl font-bold tracking-tight text-[#1c1917]">
          &lt;<span className="text-[#d9381e]">/</span>&gt;
        </span>
      </div>

      <p className="mt-8 font-mono text-xs font-medium tracking-[0.35em] text-[#78716c]">
        INITIALIZING SYSTEM
      </p>

      <div className="mt-4 h-[3px] w-40 overflow-hidden rounded-full bg-[#e7e0d6]">
        <div
          className="preloader-bar h-full rounded-full bg-[#d9381e]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
