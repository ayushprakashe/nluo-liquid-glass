// Research.js — 21 Research Centres as clickable liquid glass cards with official NLUO logos
import React, { useState } from 'react';
import htm from 'htm';
import { RESEARCH_CENTRES } from '../data/nluoData.js';

const html = htm.bind(React.createElement);
const TAGS = ['All', ...Array.from(new Set(RESEARCH_CENTRES.map(c => c.tag))).sort()];

export function Research() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? RESEARCH_CENTRES : RESEARCH_CENTRES.filter(c => c.tag === active);

  return html`
    <section class="research-wrap" id="research">
      <div class="section">
        <p class="section__eyebrow reveal">// Research & scholarship</p>
        <h2 class="section__title reveal delay-1">21 Centres of Excellence</h2>
        <p class="section__lead reveal delay-2">
          Click any centre to open its official NLUO webpage — featuring verified institutional logos downloaded from nluo.ac.in.
        </p>
        <div class="research-filters reveal delay-3" role="tablist" aria-label="Filter research centres by discipline">
          ${TAGS.map(tag => {
            const count = tag === 'All' ? RESEARCH_CENTRES.length : RESEARCH_CENTRES.filter(c => c.tag === tag).length;
            return html`
              <button key=${tag}
                      role="tab"
                      aria-selected=${active === tag}
                      class=${`filter-btn${active === tag ? ' active' : ''}`}
                      onClick=${() => setActive(tag)}>
                ${tag} <span class="filter-btn__count">${count}</span>
              </button>`;
          })}
        </div>
        <div class="research-grid">
          ${filtered.map((c, i) => html`
            <a key=${c.name}
               href=${c.url}
               target="_blank"
               rel="noopener noreferrer"
               class="research-card"
               style=${{ animationDelay: `${(i % 9) * 0.04}s` }}>
              <div class="research-card__top">
                <span class="research-card__logo">
                  <img src=${c.logo} alt=${`${c.name} official logo`} loading="lazy" />
                </span>
                <span class="research-card__tag">${c.tag}</span>
              </div>
              <h3 class="research-card__name">${c.name}</h3>
              <p class="research-card__note">${c.note}</p>
              <span class="research-card__cta">Official Page ↗</span>
            </a>`)}
        </div>
      </div>
    </section>`;
}
