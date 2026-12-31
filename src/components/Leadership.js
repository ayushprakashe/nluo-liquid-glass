// Leadership.js — Clickable University Leadership cards using verified nluoData
import React from 'react';
import htm from 'htm';
import { LEADERSHIP } from '../data/nluoData.js';

const html = htm.bind(React.createElement);

export function Leadership() {
  return html`
    <section class="leadership-wrap" id="leadership">
      <div class="section">
        <p class="section__eyebrow reveal">// University governance</p>
        <h2 class="section__title reveal delay-1">Statutory Leadership</h2>
        <div class="leadership-grid reveal delay-2">
          ${LEADERSHIP.map(l => html`
            <a
              key=${l.role}
              href="https://nluo.ac.in/about/"
              target="_blank"
              rel="noopener noreferrer"
              class="leadership-cell"
            >
              <span class="leadership-role">${l.role}</span>
              <div class="leadership-divider"></div>
              <h3 class="leadership-name">${l.name}</h3>
              <p class="leadership-note">${l.note}</p>
              <span class="leadership-cta">Governance Profile ↗</span>
            </a>`)}
        </div>
      </div>
    </section>`;
}
