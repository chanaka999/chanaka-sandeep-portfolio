import React, { useEffect } from 'react';

/* The same swarm of cursors works the whole page, like the video:
   they appear once in a ring, build the first page, then travel with
   your scroll from section to section — dragging frames open, sizing
   them, swarming between tasks — never disappearing and reappearing
   as new cursors. */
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

    const targetsOf = (sec) => {
      let targets = [...sec.querySelectorAll('[data-build]')];
      if (!targets.length) {
        targets = [...sec.querySelectorAll('h2, .liquid-glass-card, li, img, form')].slice(0, 14);
      }
      return targets;
    };
    const items = [];
    document.querySelectorAll('section, footer').forEach((sec) => {
      targetsOf(sec).forEach((el, idx) => {
        el.classList.add('build-target');
        items.push({ el, idx, frame: null, p: -1, hero: sec.id === 'hero', agent: null });
      });
    });

    if (reduced) {
      items.forEach((item) => { item.el.classList.add('built'); item.el.style.clipPath = ''; });
      return () => { layer.remove(); bar.remove(); };
    }

    // One persistent swarm of 12 cursors for the whole page.
    const agents = [];
    for (let i = 0; i < 12; i++) {
      const el = document.createElement('span');
      el.className = 'builder-cursor swarm';
      layer.appendChild(el);
      agents.push({
        el, i,
        x: window.innerWidth / 2, y: window.innerHeight / 2,
        tx: window.innerWidth / 2, ty: window.innerHeight / 2,
        item: null,
        phase: Math.random() * Math.PI * 2,
        speed: 0.10 + Math.random() * 0.06,
      });
    }

    const ensureFrame = (item) => {
      if (item.frame) return;
      const frame = document.createElement('div');
      frame.className = 'builder-frame';
      frame.innerHTML = '<span class="fh tl"></span><span class="fh tr"></span><span class="fh bl"></span><span class="fh br"></span>';
      layer.appendChild(frame);
      item.frame = frame;
    };
    const dropFrame = (item) => {
      if (item.frame) item.frame.remove();
      item.frame = null;
      if (item.agent) { item.agent.item = null; item.agent = null; }
    };

    const render = (item, p) => {
      const el = item.el;
      if (p <= 0) {
        if (item.p !== 0) {
          el.classList.remove('built', 'selecting');
          el.style.clipPath = 'inset(0 100% 100% 0)';
          dropFrame(item);
        }
        item.p = 0;
        return;
      }
      if (p >= 1) {
        if (item.p !== 1) {
          el.classList.add('built');
          el.classList.remove('selecting');
          el.style.clipPath = '';
          dropFrame(item);
        }
        item.p = 1;
        return;
      }
      item.p = p;
      const r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) return;
      el.classList.add('built', 'selecting');
      const e = 1 - Math.pow(1 - p, 2);
      const w = Math.max(14, r.width * e);
      const h = Math.max(14, r.height * e);
      el.style.clipPath = `inset(0 ${100 - (w / r.width) * 100}% ${100 - (h / r.height) * 100}% 0)`;
      ensureFrame(item);
      item.frame.style.left = r.left + 'px';
      item.frame.style.top = r.top + 'px';
      item.frame.style.width = w + 'px';
      item.frame.style.height = h + 'px';
      // The assigned swarm cursor sits on the frame's dragging corner.
      if (!item.agent) {
        const free = agents.find((a) => !a.item);
        if (free) { free.item = item; item.agent = free; }
      }
      if (item.agent) {
        item.agent.tx = r.left + w;
        item.agent.ty = r.top + h;
        item.agent.speed = 0.34;
      }
    };

    const heroStart = performance.now() + 2050;
    let raf = 0;
    const tick = (now) => {
      const h = document.documentElement;
      const sp = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      bar.style.transform = `scaleX(${sp})`;
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      items.forEach((item) => {
        if (item.hero) {
          const local = (now - heroStart - item.idx * 170) / 950;
          render(item, Math.max(0, Math.min(1, local)));
          return;
        }
        const r = item.el.getBoundingClientRect();
        const start = vh * 0.94;
        const end = vh * 0.38;
        const p = (start - r.top) / Math.max(1, start - end);
        render(item, Math.max(0, Math.min(1, p)));
      });

      // Free cursors keep working: they swarm and drift around the
      // viewport, gathering near the next section, like the video.
      const t = now * 0.001;
      agents.forEach((a) => {
        if (!a.item) {
          if (now < heroStart) {
            // Opening ring.
            const ang = (a.i / agents.length) * Math.PI * 2 + t * 0.9;
            a.tx = vw / 2 + Math.cos(ang) * 92;
            a.ty = vh * 0.42 + Math.sin(ang) * 92;
            a.speed = 0.16;
          } else {
            const gx = vw * (0.14 + 0.72 * ((a.i * 0.618) % 1));
            const gy = vh * (0.16 + 0.68 * ((a.i * 0.382) % 1));
            a.tx = gx + Math.sin(t * 0.7 + a.phase) * 70;
            a.ty = gy + Math.cos(t * 0.55 + a.phase * 1.7) * 54;
            a.speed = 0.055;
          }
        }
        a.x += (a.tx - a.x) * a.speed;
        a.y += (a.ty - a.y) * a.speed;
        const rot = Math.sin(t * 1.4 + a.phase) * 14;
        a.el.style.transform = `translate(${a.x}px,${a.y}px) rotate(${rot}deg)`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      layer.remove();
      bar.remove();
    };
  }, []);
  return null;
}
