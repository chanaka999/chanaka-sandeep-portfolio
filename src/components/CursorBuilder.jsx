import React, { useEffect } from 'react';

/* Many small white cursors generate each section as you scroll,
   like the reference video: cursors fly to elements, click, and the
   element appears with a design-tool selection outline. */
export default function CursorBuilder() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const layer = document.createElement('div');
    layer.className = 'builder-layer';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.appendChild(bar);
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      bar.style.transform = `scaleX(${p})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const spawn = (x, y, tx, ty, delay, done) => {
      const c = document.createElement('span');
      c.className = 'builder-cursor';
      c.style.left = x + 'px';
      c.style.top = y + 'px';
      layer.appendChild(c);
      const mx = (x + tx) / 2 + (Math.random() * 180 - 90);
      const my = Math.min(y, ty) - 50 - Math.random() * 90;
      const anim = c.animate(
        [
          { transform: 'translate(0,0) rotate(-10deg)', opacity: 0 },
          { opacity: 1, offset: 0.12 },
          { transform: `translate(${mx - x}px,${my - y}px) rotate(14deg)`, offset: 0.55 },
          { transform: `translate(${tx - x}px,${ty - y}px) rotate(0deg) scale(0.92)`, opacity: 1 },
        ],
        { duration: 720 + Math.random() * 380, delay, easing: 'cubic-bezier(.22,.8,.3,1)', fill: 'forwards' }
      );
      anim.onfinish = () => {
        if (done) done();
        const click = document.createElement('span');
        click.className = 'builder-click';
        click.style.left = tx + 'px';
        click.style.top = ty + 'px';
        layer.appendChild(click);
        setTimeout(() => click.remove(), 560);
        const out = c.animate(
          [
            { opacity: 1 },
            { transform: `translate(${tx - x + 34}px,${ty - y - 52}px) rotate(20deg)`, opacity: 0 },
          ],
          { duration: 540, delay: 200, easing: 'ease-out', fill: 'forwards' }
        );
        out.onfinish = () => c.remove();
      };
    };

    const buildEl = (el, i) => {
      if (el.classList.contains('built')) return;
      if (reduced) { el.classList.add('built'); return; }
      const r = el.getBoundingClientRect();
      const tx = Math.max(8, r.left + Math.min(44, r.width * 0.12));
      const ty = Math.max(8, r.top + Math.min(32, r.height * 0.2));
      const sx = window.innerWidth / 2 + (Math.random() * 340 - 170);
      const sy = window.innerHeight * (0.2 + Math.random() * 0.55);
      spawn(sx, sy, tx, ty, i * 115, () => {
        el.classList.add('built', 'selecting');
        setTimeout(() => el.classList.remove('selecting'), 980);
      });
    };

    const targetsOf = (sec) => {
      let targets = [...sec.querySelectorAll('[data-build]')];
      if (!targets.length) {
        targets = [...sec.querySelectorAll('h2, .liquid-glass-card, li, img, form')].slice(0, 14);
      }
      return targets;
    };

    const ringFinale = () => {
      if (reduced) return;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight * 0.42;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        spawn(cx + Math.cos(a) * 260, cy + Math.sin(a) * 200, cx + Math.cos(a) * 92, cy + Math.sin(a) * 92, i * 60, null);
      }
    };

    const buildSection = (sec) => {
      targetsOf(sec).forEach((el, i) => {
        el.classList.add('build-target');
        buildEl(el, i);
      });
      if (sec.tagName === 'FOOTER') setTimeout(ringFinale, 900);
    };

    const hero = document.getElementById('hero');
    if (hero) hero.querySelectorAll('[data-build]').forEach((el) => el.classList.add('build-target'));
    const sections = [...document.querySelectorAll('section:not(#hero), footer')];
    sections.forEach((sec) => targetsOf(sec).forEach((el) => el.classList.add('build-target')));

    const heroTimer = setTimeout(() => { if (hero) buildSection(hero); }, 2000);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { buildSection(e.target); io.unobserve(e.target); }
        });
      },
      { threshold: 0.1 }
    );
    sections.forEach((s) => io.observe(s));
    const safety = setTimeout(
      () => document.querySelectorAll('.build-target').forEach((el) => el.classList.add('built')),
      10000
    );
    return () => {
      clearTimeout(heroTimer);
      clearTimeout(safety);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      layer.remove();
      bar.remove();
    };
  }, []);
  return null;
}
