// Programmes.js — Liquid glass SpotlightCard grid where every card is fully clickable
import React from 'react';
import htm from 'htm';
import SpotlightCard from './reactbits/SpotlightCard.js';
import { PROGRAMMES } from '../data/nluoData.js';

const html = htm.bind(React.createElement);

export function Programmes() {
  return html`
    <section class="programmes-wrap" id="programmes">
      <div class="section">
        <p class="section__eyebrow reveal">// Academic programmes</p>
        <h2 class="section__title reveal delay-1">Law in every dimension</h2>
        <p class="section__lead reveal delay-2">
          From integrated five-year honours tracks to specialized master’s and doctoral research — click any programme card to view official curriculum and eligibility.
        </p>
        <div class="programmes-grid">
          ${PROGRAMMES.map((p, i) => html`
            <a
              key=${p.degree}
              href=${p.url}
              target="_blank"
              rel="noopener noreferrer"
              class="prog-card-link reveal delay-${(i % 4) + 1}"
            >
              <${SpotlightCard}
                className="prog-card glass-reactive"
                spotlightColor="rgba(179,32,38,0.16)"
                theme="light"
              >
                <span class="prog-level">${p.level}</span>
                <h3 class="prog-title">${p.degree}</h3>
                <div class="prog-chips">
                  <span class="prog-chip">${p.duration}</span>
                  <span class="prog-chip">${p.intake}</span>
                  <span class="prog-chip">${p.pathway}</span>
                </div>
                <p class="prog-desc">${p.description}</p>
                <span class="prog-link">Curriculum & Eligibility ↗</span>
              </${SpotlightCard}>
            </a>`)}
        </div>
      </div>
    </section>`;
}
