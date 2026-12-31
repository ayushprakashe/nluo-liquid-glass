// Hero.js — Liquid glass editorial hero with interactive clickable 3D Treatise shelf
import React, { useEffect, useRef, useState } from 'react';
import htm from 'htm';
import { TREATISE_VOLUMES, UNIVERSITY } from '../data/nluoData.js';

const html = htm.bind(React.createElement);

const HEADLINE_WORDS_1 = ['Where', 'Justice', 'Finds', 'Its', 'Voice'];
const HEADLINE_WORDS_2 = ['Through', 'Law', '&', 'Truth'];
const ACCREDITATION_CHIPS = [
  { label: 'NAAC Accredited', href: 'https://nluo.ac.in/naac-ssr-aqar/' },
  { label: 'UGC 12(B)', href: 'https://www.ugc.gov.in/' },
  { label: 'BCI Affiliated', href: 'https://www.barcouncilofindia.org/' },
  { label: 'NIRF #15 Law', href: 'https://nluo.ac.in/nirf/' },
];

export function Hero() {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(1);
  const selectedVol = TREATISE_VOLUMES[selectedIndex];

  useEffect(() => {
    if (!canvasRef.current) return;
    let mounted = true;
    import('../three/BookScene.js')
      .then(({ BookScene }) => {
        if (!mounted || !canvasRef.current) return;
        sceneRef.current = new BookScene(
          canvasRef.current,
          (vol, idx) => {
            setSelectedIndex(idx);
          },
          (vol) => {
            if (vol && vol.url) {
              window.open(vol.url, '_blank', 'noopener,noreferrer');
            }
          }
        );
      })
      .catch(err => console.warn('BookScene failed to load:', err));
    return () => {
      mounted = false;
      if (sceneRef.current) sceneRef.current.destroy();
    };
  }, []);

  const stepVolume = (delta) => {
    const next = (selectedIndex + delta + TREATISE_VOLUMES.length) % TREATISE_VOLUMES.length;
    setSelectedIndex(next);
    if (sceneRef.current) {
      sceneRef.current.selectedIndex = next;
    }
  };

  return html`
    <section class="hero" id="hero" aria-label="Hero">
      <div class="hero__copy">
        <span class="hero__index">// ${UNIVERSITY.shortName} · ${UNIVERSITY.established}</span>

        <h1 class="hero__headline">
          <span class="hero__line">
            ${HEADLINE_WORDS_1.map((w, i) => html`
              <span key=${w} class="hero__word in-blur" style=${{ '--d': `${180 + i * 70}ms` }}>${w}</span> `)}
          </span>
          <br/>
          <em class="hero__line">
            ${HEADLINE_WORDS_2.map((w, i) => html`
              <span key=${w} class="hero__word in-blur" style=${{ '--d': `${540 + i * 70}ms` }}>${w}</span> `)}
          </em>
        </h1>

        <blockquote class="hero__motto glass-reactive">
          “${UNIVERSITY.mottoSanskrit}” — ${UNIVERSITY.mottoEnglish}
          <strong>${UNIVERSITY.mottoSource} · ${UNIVERSITY.campusName}</strong>
        </blockquote>

        <div class="hero__actions">
          <a href="#programmes" class="btn btn--primary">Explore Academics →</a>
          <a href="#research" class="btn btn--outline">View 21 Research Centres</a>
        </div>

        <div class="hero__chips">
          ${ACCREDITATION_CHIPS.map(c => html`
            <a key=${c.label} href=${c.href} target="_blank" rel="noopener noreferrer" class="chip">${c.label}</a>`)}
        </div>
      </div>

      <div class="hero__canvas-col">
        <canvas
          ref=${canvasRef}
          id="book-canvas"
          aria-label="Interactive 3D shelf of twelve NLUO legal treatise volumes. Hover to preview, click any floating book to open that centre's official website."
        ></canvas>

        ${selectedVol && html`
          <aside class="hero__treatise-plaque glass-reactive" aria-live="polite">
            <div class="hero__plaque-top">
              <div class="hero__plaque-logo">
                <img src=${selectedVol.logo} alt=${`${selectedVol.centreName} logo`} />
              </div>
              <div class="hero__plaque-meta">
                <div class="hero__plaque-head">
                  <span class="hero__plaque-code">${selectedVol.code} · ${selectedVol.category}</span>
                  <span class="hero__plaque-hint">${selectedIndex + 1} / ${TREATISE_VOLUMES.length}</span>
                </div>
                <h2 class="hero__plaque-title">${selectedVol.title}</h2>
                <p class="hero__plaque-centre">${selectedVol.centreName}</p>
              </div>
            </div>
            <p class="hero__plaque-summary">${selectedVol.summary}</p>
            <div class="hero__plaque-footer">
              <div class="hero__plaque-nav">
                <button type="button" class="plaque-btn" onClick=${() => stepVolume(-1)} aria-label="Previous treatise volume">‹</button>
                <button type="button" class="plaque-btn" onClick=${() => stepVolume(1)} aria-label="Next treatise volume">›</button>
              </div>
              <a
                href=${selectedVol.url}
                target="_blank"
                rel="noopener noreferrer"
                class="hero__plaque-link"
              >
                Visit Official Centre ↗
              </a>
            </div>
          </aside>
        `}
      </div>
    </section>`;
}
