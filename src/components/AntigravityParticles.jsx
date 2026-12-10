import React, { useEffect, useRef } from 'react';

const COLOR_STOPS = [
  [99, 102, 241],  // Indigo
  [59, 130, 246],  // Blue
  [139, 92, 246],  // Violet
  [225, 29, 72],   // Crimson
  [217, 56, 30],   // Golden Gate Orange
  [245, 158, 11],  // Amber Gold
  [99, 102, 241],  // Loop back to Indigo
];

function getAngleColor(angle) {
  const t = ((angle + Math.PI) / (Math.PI * 2)) % 1;
  const scaled = t * (COLOR_STOPS.length - 1);
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const c1 = COLOR_STOPS[idx];
  const c2 = COLOR_STOPS[Math.min(idx + 1, COLOR_STOPS.length - 1)];
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * frac);
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * frac);
  const b = Math.round(c1[2] + (c2[2] - c1[2]) * frac);
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Interactive radial dash-dot particle field inspired by Google Antigravity.
 * Uses a Fibonacci spiral lattice with smooth angular color gradients and magnetic cursor parting.
 */
export default function AntigravityParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999, active: false, smoothX: 0, smoothY: 0 };
    let particles = [];

    const initParticles = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = width * 0.5;
      const cy = height * 0.43;

      if (!mouse.active) {
        mouse.smoothX = cx;
        mouse.smoothY = cy;
      }

      const maxRadius = Math.hypot(width * 0.62, height * 0.65);
      const count = Math.min(Math.max(Math.floor((width * height) / 1150), 600), 1350);
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      particles = [];

      for (let i = 0; i < count; i++) {
        const frac = (i + 0.5) / count;
        const r = Math.sqrt(frac) * maxRadius;
        const theta = i * goldenAngle;

        const jitterR = (Math.random() - 0.5) * 10;
        const jitterT = (Math.random() - 0.5) * 0.08;
        const px = cx + (r + jitterR) * Math.cos(theta + jitterT);
        const py = cy + (r + jitterR) * Math.sin(theta + jitterT);

        if (px < -30 || px > width + 30 || py < -30 || py > height + 30) continue;

        particles.push({
          baseX: px,
          baseY: py,
          x: px,
          y: py,
          vx: 0,
          vy: 0,
          baseRadius: r,
          baseTheta: theta,
          length: 2.2 + Math.random() * 2.8,
          thickness: 1.15 + Math.random() * 0.55,
          color: getAngleColor(theta),
          phase: Math.random() * Math.PI * 2,
          alpha: 0.5 + Math.random() * 0.4,
        });
      }
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x >= -60 &&
        mouse.x <= width + 60 &&
        mouse.y >= -60 &&
        mouse.y <= height + 60;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.touches[0].clientX - rect.left;
        mouse.y = e.touches[0].clientY - rect.top;
        mouse.active = true;
      }
    };

    initParticles();
    window.addEventListener('resize', initParticles);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.43;

      const targetX = mouse.active ? mouse.x : cx + Math.cos(time * 0.4) * 90;
      const targetY = mouse.active ? mouse.y : cy + Math.sin(time * 0.5) * 55;
      mouse.smoothX += (targetX - mouse.smoothX) * 0.1;
      mouse.smoothY += (targetY - mouse.smoothY) * 0.1;

      const cursorRadius = Math.min(width, height) * 0.24;
      const clearRx = Math.min(width * 0.30, 290);
      const clearRy = 120;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const wave = Math.sin(p.baseRadius * 0.018 - time * 1.4 + p.phase * 0.4) * 5;
        const ambientX = p.baseX + Math.cos(p.baseTheta) * wave;
        const ambientY = p.baseY + Math.sin(p.baseTheta) * wave;

        if (!prefersReducedMotion) {
          const dx = p.x - mouse.smoothX;
          const dy = p.y - mouse.smoothY;
          const dist = Math.hypot(dx, dy) || 1;

          if (mouse.active && dist < cursorRadius) {
            const force = Math.pow(1 - dist / cursorRadius, 2.2);
            const push = 14 * force;
            const swirl = 2.8 * force;
            p.vx += (dx / dist) * push - (dy / dist) * swirl;
            p.vy += (dy / dist) * push + (dx / dist) * swirl;
          }

          p.vx += (ambientX - p.x) * 0.06;
          p.vy += (ambientY - p.y) * 0.06;
          p.vx *= 0.82;
          p.vy *= 0.82;
          p.x += p.vx;
          p.y += p.vy;
        } else {
          p.x = p.baseX;
          p.y = p.baseY;
        }

        const ex = (p.x - cx) / clearRx;
        const ey = (p.y - cy) / clearRy;
        const ellipseDist = Math.hypot(ex, ey);
        if (ellipseDist < 0.65) continue;
        const centerAlpha = Math.min((ellipseDist - 0.65) / 0.5, 1);

        const angle = Math.atan2(p.y - mouse.smoothY, p.x - mouse.smoothX);
        const speed = Math.hypot(p.vx, p.vy);
        const streakLen = p.length + Math.min(speed * 0.6, 4);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(angle);
        ctx.globalAlpha = p.alpha * centerAlpha;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.thickness;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-streakLen * 0.5, 0);
        ctx.lineTo(streakLen * 0.5, 0);
        ctx.stroke();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', initParticles);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
      aria-hidden="true"
    />
  );
}
