// Manifesto.js — Scroll-driven word-by-word fill section
import React, { useRef, useEffect } from 'react';
import htm from 'htm';
const html = htm.bind(React.createElement);

const MANIFESTO_TEXT = `We were founded not merely to teach law — but to teach justice. Satye Sthito Dharmah: truth is where law lives. National Law University Odisha exists to shape minds that will carry justice into every courtroom, every legislature, and every community in India and beyond.`;

export function Manifesto() {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const spans = container.querySelectorAll('.manifesto__word');

    const obs = new IntersectionObserver(() => {}, { threshold: 0 });

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress: 0 when top of section at bottom of viewport; 1 when section is fully scrolled past top
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (rect.height + vh * 0.5)));
      const litCount = Math.floor(progress * spans.length);
      spans.forEach((sp, i) => {
        sp.classList.toggle('lit', i < litCount);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const words = MANIFESTO_TEXT.split(' ');

  return html`
    <div class="manifesto-wrap" aria-label="NLUO Manifesto">
      <div class="manifesto" ref=${ref}>
        <p class="manifesto__label">// Our founding vision</p>
        <p class="manifesto__text">
          ${words.map((w, i) => html`
            <span key=${i} class="manifesto__word">${w} </span>`)}
        </p>
        <p class="manifesto__sub">Established 2009 · Cuttack, Odisha · 21 Centres of Excellence</p>
      </div>
    </div>`;
}
