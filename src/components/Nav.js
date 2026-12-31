// Nav.js — Floating pill navigation
import React, { useState, useEffect, useCallback } from 'react';
import htm from 'htm';
import CrestSvg from './CrestSvg.js';

const html = htm.bind(React.createElement);

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Academics', href: '#programmes' },
  { label: 'Research', href: '#research' },
  { label: 'Students', href: '#notices' },
  { label: 'Admissions', href: 'https://consortiumofnlus.ac.in/', ext: true },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeDrawer = useCallback((e) => {
    if (e.target === e.currentTarget) setDrawerOpen(false);
  }, []);

  return html`
    <${React.Fragment}>
      <nav class=${`nav${scrolled ? ' nav--scrolled' : ''}`}>
        <a href="#" class="nav__brand" aria-label="NLUO Home">
          <${CrestSvg} size=${38} />
          <div class="nav__brand-text">
            <span class="nav__brand-title">NLUO</span>
            <span class="nav__brand-sub">National Law University Odisha</span>
          </div>
        </a>
        <div class="nav__links" role="navigation" aria-label="Main">
          ${LINKS.map(l => html`
            <a key=${l.label}
               href=${l.href}
               class="nav__link"
               target=${l.ext ? '_blank' : undefined}
               rel=${l.ext ? 'noopener noreferrer' : undefined}>
              ${l.label}
            </a>`)}
        </div>
        <a href="https://consortiumofnlus.ac.in/" target="_blank" rel="noopener noreferrer" class="nav__cta">
          Apply via CLAT →
        </a>
        <button class="nav__burger" aria-label="Open menu" onClick=${() => setDrawerOpen(true)}>
          <span></span><span></span><span></span>
        </button>
      </nav>

      ${drawerOpen && html`
        <div class="nav__drawer nav__drawer--open" onClick=${closeDrawer}>
          <button class="nav__drawer-close" onClick=${() => setDrawerOpen(false)} aria-label="Close menu">✕</button>
          ${LINKS.map(l => html`
            <a key=${l.label}
               href=${l.href}
               class="nav__link"
               onClick=${() => setDrawerOpen(false)}
               target=${l.ext ? '_blank' : undefined}
               rel=${l.ext ? 'noopener noreferrer' : undefined}>
              ${l.label}
            </a>`)}
          <a href="https://consortiumofnlus.ac.in/" target="_blank" rel="noopener noreferrer" class="nav__cta" onClick=${() => setDrawerOpen(false)}>
            Apply via CLAT →
          </a>
        </div>`}
    </${React.Fragment}>`;
}
