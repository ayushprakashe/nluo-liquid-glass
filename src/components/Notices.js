// Notices.js — Reactive liquid glass bulletin board with verified links
import React from 'react';
import htm from 'htm';
import { NOTICES, UNIVERSITY } from '../data/nluoData.js';

const html = htm.bind(React.createElement);

export function Notices() {
  return html`
    <section class="notices-wrap" id="notices">
      <div class="section">
        <p class="section__eyebrow reveal">// Latest updates</p>
        <h2 class="section__title reveal delay-1">News, Conclaves & Admissions</h2>
        <div class="notices-panel reveal delay-2">
          <div class="notices-header">
            <h3>Official Bulletin Board</h3>
            <a href="https://nluo.ac.in/news/" target="_blank" rel="noopener noreferrer" class="notices-all">
              Official News Portal ↗
            </a>
          </div>
          ${NOTICES.map((n, i) => html`
            <a key=${i}
               href=${n.url}
               target="_blank"
               rel="noopener noreferrer"
               class="notice-row">
              <span class="notice-date">${n.date}</span>
              <span class="notice-cat">${n.category}</span>
              <div class="notice-body">
                <div class="notice-title">${n.title}</div>
                <div class="notice-detail">${n.detail}</div>
              </div>
              <span class="notice-arrow" aria-hidden="true">↗</span>
            </a>`)}
        </div>
      </div>
    </section>`;
}
