import React, { useEffect, useRef } from 'react';

// The hero photo breaks into small pieces as you scroll down, the pieces
// come together as a paper rocket, and the rocket flies down while the
// next section loads. Scrolling back up reverses the whole thing.
// Pieces are drawn with drawImage slices (no pixel reading), so it also
// works when the page is opened as a local file.
export default function RocketPhoto({ src, alt }) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !img || !canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const COLS = 46;
    let particles = [];
    let raf = 0;
    let currentP = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    // Random point inside a paper-dart shape (two wing triangles),
    // rotated so the nose points down-right as it flies down.
    const planePoint = () => {
      const nose = [1, 0.42];
      const topTail = [0.02, 0.02];
      const fold = [0.42, 0.6];
      const botTail = [0.16, 0.98];
      const tri = Math.random() < 0.55 ? [nose, topTail, fold] : [nose, fold, botTail];
      let r1 = Math.random();
      let r2 = Math.random();
      if (r1 + r2 > 1) {
        r1 = 1 - r1;
        r2 = 1 - r2;
      }
      const x = tri[0][0] + r1 * (tri[1][0] - tri[0][0]) + r2 * (tri[2][0] - tri[0][0]);
      const y = tri[0][1] + r1 * (tri[1][1] - tri[0][1]) + r2 * (tri[2][1] - tri[0][1]);
      const a = 0.66;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      const dx = x - 0.5;
      const dy = y - 0.5;
      return [0.5 + dx * cos - dy * sin, 0.5 + dx * sin + dy * cos];
    };

    const buildParticles = () => {
      const natW = img.naturalWidth;
      const natH = img.naturalHeight;
      if (!natW || !natH) return;
      const rows = Math.round((COLS * natH) / natW);
      particles = [];
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < COLS; col++) {
          const u = (col + 0.5) / COLS;
          const v = (row + 0.5) / rows;
          const ang = Math.atan2(v - 0.5, u - 0.5) + (Math.random() - 0.5) * 0.9;
          const dist = 50 + Math.random() * 230;
          particles.push({
            u,
            v,
            sx: (col * natW) / COLS,
            sy: (row * natH) / rows,
            sw: natW / COLS,
            sh: natH / rows,
            scatterX: Math.cos(ang) * dist,
            scatterY: Math.sin(ang) * dist * 0.8 - 30,
            target: planePoint(),
            delay: Math.random() * 0.12,
          });
        }
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();
    window.addEventListener('resize', resize);
    if (img.complete) buildParticles();
    else img.addEventListener('load', buildParticles);

    const clamp01 = (x) => Math.min(1, Math.max(0, x));
    const easeOut = (x) => 1 - Math.pow(1 - x, 3);
    const easeInOut = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      const targetP = reduced ? 0 : clamp01(window.scrollY / 650);
      currentP += (targetP - currentP) * 0.14;
      if (Math.abs(targetP - currentP) < 0.0004) currentP = targetP;
      const p = currentP;

      if (p <= 0.001 || !particles.length) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        img.style.opacity = reduced ? String(1 - clamp01(window.scrollY / 450)) : '1';
        canvas.style.display = 'none';
        return;
      }

      canvas.style.display = 'block';
      img.style.opacity = String(1 - clamp01(p / 0.07));

      // Photo box position and object-cover mapping, so pieces start
      // exactly where the photo is.
      const rect = wrap.getBoundingClientRect();
      const natW = img.naturalWidth;
      const natH = img.naturalHeight;
      const scale = Math.max(rect.width / natW, rect.height / natH);
      const dispW = natW * scale;
      const dispH = natH * scale;
      const offX = rect.left + (rect.width - dispW) / 2;
      const offY = rect.top; // object-top
      const tileHome = dispW / COLS;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rocketW = Math.min(vw * 0.5, 540);
      const rocketH = rocketW * 0.78;
      const centerX = rect.left + rect.width / 2 - p * vw * 0.14;
      const centerY = rect.top + rect.height * 0.4 + p * vh * 0.98;
      const alpha = 1 - clamp01((p - 0.88) / 0.12);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);
      ctx.globalAlpha = alpha;

      for (const pt of particles) {
        const local = clamp01((p - pt.delay) / (1 - pt.delay));
        const s = easeOut(clamp01(local / 0.4));
        const f = easeInOut(clamp01((local - 0.34) / 0.46));
        const homeX = offX + pt.u * dispW;
        const homeY = offY + pt.v * dispH;
        const scatX = homeX + pt.scatterX * s;
        const scatY = homeY + pt.scatterY * s + local * local * 150;
        const targX = centerX + (pt.target[0] - 0.5) * rocketW;
        const targY = centerY + (pt.target[1] - 0.5) * rocketH;
        const x = scatX + (targX - scatX) * f;
        const y = scatY + (targY - scatY) * f;
        const size = tileHome + (5.5 - tileHome) * f;
        ctx.drawImage(
          img,
          pt.sx,
          pt.sy,
          pt.sw,
          pt.sh,
          x - size / 2,
          y - size / 2,
          size + 0.6,
          size + 0.6
        );
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      img.removeEventListener('load', buildParticles);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative aspect-[3/4] lg:aspect-auto lg:h-full overflow-hidden">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-30 pointer-events-none"
        style={{ display: 'none' }}
        aria-hidden="true"
      />
    </div>
  );
}
