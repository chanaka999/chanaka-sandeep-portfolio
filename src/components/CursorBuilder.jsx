import React, { useEffect } from 'react';

/* Cursors work together with scrolling, like the reference video:
   as you scroll, a cursor drags each element's frame open and sizes
   it while the element loads inside. Scrolling back up reverses it.
   The first page builds on load; every other section builds with
   your scroll, the same way. */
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

    // Register every buildable element on the page.
    const items = [];
    document.querySelectorAll('section, footer').forEach((sec) => {
      targetsOf(sec).forEach((el, idx) => {
        el.classList.add('build-target');
        items.push({ el, idx, frame: null, cursor: null, p: -1, hero: sec.id === 'hero' });
      });
    });

    const ensureTools = (item) => {
      if (item.frame) return;
      const frame = document.createElement('div');
      frame.className = 'builder-frame';
      frame.innerHTML = '<span class="fh tl"></span><span class="fh tr"></span><span class="fh bl"></span><span class="fh br"></span>';
      layer.appendChild(frame);
      const cursor = document.createElement('span');
      cursor.className = 'builder-cursor';
      layer.appendChild(cursor);
      item.frame = frame;
      item.cursor = cursor;
    };
    const dropTools = (item) => {
      if (item.frame) item.frame.remove();
      if (item.cursor) item.cursor.remove();
      item.frame = null;
      item.cursor = null;
    };

    // p = 0 hidden, 0..1 cursor dragging the frame open, 1 built.
    const render = (item, p) => {
      if (Math.abs(p - item.p) < 0.001) return;
      item.p = p;
      const el = item.el;
      if (p <= 0) {
        el.classList.remove('built', 'selecting');
        el.style.clipPath = 'inset(0 100% 100% 0)';
        dropTools(item);
        return;
      }
      if (p >= 1) {
        el.classList.add('built');
        el.classList.remove('selecting');
        el.style.clipPath = '';
        dropTools(item);
        return;
      }
      const r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) return;
      el.classList.add('built', 'selecting');
      const e = 1 - Math.pow(1 - p, 2);
      const w = Math.max(14, r.width * e);
      const h = Math.max(14, r.height * e);
      el.style.clipPath = `inset(0 ${100 - (w / r.width) * 100}% ${100 - (h / r.height) * 100}% 0)`;
      ensureTools(item);
      item.frame.style.left = r.left + 'px';
      item.frame.style.top = r.top + 'px';
      item.frame.style.width = w + 'px';
      item.frame.style.height = h + 'px';
      item.cursor.style.left = r.left + 'px';
      item.cursor.style.top = r.top + 'px';
      item.cursor.style.transform = `translate(${w}px,${h}px)`;
    };

    if (reduced) {
      items.forEach((item) => render(item, 1));
      return () => { layer.remove(); bar.remove(); };
    }

    // First page: builds on load, right after the cursor-ring preloader.
    const heroItems = items.filter((i) => i.hero);
    const heroStart = performance.now() + 2050;
    let raf = 0;
    const tick = (now) => {
      const h = document.documentElement;
      const sp = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      bar.style.transform = `scaleX(${sp})`;
      const vh = window.innerHeight;
      items.forEach((item) => {
        if (item.hero) {
          const local = (now - heroStart - item.idx * 170) / 950;
          render(item, Math.max(0, Math.min(1, local)));
          return;
        }
        // Scroll-scrubbed: progress follows the element's position.
        const r = item.el.getBoundingClientRect();
        const start = vh * 0.94;
        const end = vh * 0.38;
        const p = (start - r.top) / Math.max(1, start - end);
        render(item, Math.max(0, Math.min(1, p)));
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
