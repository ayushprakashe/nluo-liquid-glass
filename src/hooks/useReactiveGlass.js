// useReactiveGlass.js — Global pointer-tracking specular sheen & subtle reactive physics
export function initReactiveGlass() {
  if (typeof window === 'undefined') return () => {};
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return () => {};

  const SELECTOR = [
    '.glass-reactive',
    '.btn',
    '.chip',
    '.filter-btn',
    '.research-card',
    '.notice-row',
    '.leadership-cell',
    '.metric-strip__item',
    '.hero__treatise-plaque',
    '.nav',
    '.footer__partner',
    '.footer__social'
  ].join(', ');

  let activeEl = null;
  let raf = 0;
  let lastEvent = null;

  const update = () => {
    raf = 0;
    if (!lastEvent) return;
    const e = lastEvent;
    const target = e.target instanceof Element ? e.target.closest(SELECTOR) : null;

    if (activeEl && activeEl !== target) {
      activeEl.removeAttribute('data-glow');
    }
    activeEl = target;

    if (target) {
      const rect = target.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      target.style.setProperty('--mx', `${x.toFixed(1)}%`);
      target.style.setProperty('--my', `${y.toFixed(1)}%`);
      target.setAttribute('data-glow', '');
    }

    // Subtle parallax shift for ambient liquid orbs
    const px = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 28;
    const py = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 24;
    document.documentElement.style.setProperty('--orb-x', `${px.toFixed(1)}px`);
    document.documentElement.style.setProperty('--orb-y', `${py.toFixed(1)}px`);
  };

  const onMove = (e) => {
    lastEvent = e;
    if (!raf) raf = requestAnimationFrame(update);
  };

  const onLeave = () => {
    if (activeEl) {
      activeEl.removeAttribute('data-glow');
      activeEl = null;
    }
  };

  document.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerleave', onLeave, { passive: true });

  return () => {
    cancelAnimationFrame(raf);
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerleave', onLeave);
  };
}
