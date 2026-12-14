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
      if (r.width < 4 || r.height < 4) { el.classList.add('built'); return; }
      const delay = i * 170;
      // Cursor flies to the element's top-left corner first.
      const sx = window.innerWidth / 2 + (Math.random() * 340 - 170);
      const sy = window.innerHeight * (0.2 + Math.random() * 0.55);
      spawn(sx, sy, r.left, r.top, delay, () => {
        // Then it drags a frame open: the frame is pulled from the
        // top-left corner to the bottom-right, resizing as it goes,
        // and the element loads inside the frame.
        const frame = document.createElement('div');
        frame.className = 'builder-frame';
        frame.style.left = r.left + 'px';
        frame.style.top = r.top + 'px';
        frame.style.width = '14px';
        frame.style.height = '14px';
        frame.innerHTML = '<span class="fh tl"></span><span class="fh tr"></span><span class="fh bl"></span><span class="fh br"></span>';
        layer.appendChild(frame);
        const dragger = document.createElement('span');
        dragger.className = 'builder-cursor';
        dragger.style.left = r.left + 'px';
        dragger.style.top = r.top + 'px';
        layer.appendChild(dragger);
        el.classList.add('built');
        el.style.clipPath = 'inset(0 98% 96% 0)';
        const dur = 680 + Math.min(520, r.width * 0.55);
        const t0 = performance.now();
        const step = (now) => {
          const raw = Math.min(1, (now - t0) / dur);
          const e = 1 - Math.pow(1 - raw, 3);
          const w = 14 + (r.width - 14) * e;
          const h = 14 + (r.height - 14) * e;
          frame.style.width = w + 'px';
          frame.style.height = h + 'px';
          dragger.style.transform = `translate(${w}px,${h}px)`;
          el.style.clipPath = `inset(0 ${100 - (w / r.width) * 100}% ${100 - (h / r.height) * 100}% 0)`;
          if (raw < 1) {
            requestAnimationFrame(step);
          } else {
            el.style.clipPath = '';
            el.classList.add('selecting');
            setTimeout(() => el.classList.remove('selecting'), 700);
            frame.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, delay: 260, fill: 'forwards' })
              .onfinish = () => frame.remove();
            dragger.animate(
              [
                { transform: `translate(${r.width}px,${r.height}px)`, opacity: 1 },
                { transform: `translate(${r.width + 44}px,${r.height - 58}px) rotate(20deg)`, opacity: 0 },
              ],
              { duration: 540, delay: 300, easing: 'ease-out', fill: 'forwards' }
            ).onfinish = () => dragger.remove();
          }
        };
        requestAnimationFrame(step);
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
