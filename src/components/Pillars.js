// Pillars.js — Three interactive 3D liquid-glass TiltedCard flip cards with official logos
import React from 'react';
import htm from 'htm';
import TiltedCard from './reactbits/TiltedCard.js';
import { PILLARS_3D } from '../data/nluoData.js';

const html = htm.bind(React.createElement);

function PillarFront({ p }) {
  return html`
    <div class="pillar-front">
      <div class="pillar-top-row">
        <span class="pillar-index">${p.index}</span>
        ${p.logo && html`
          <span class="pillar-logo-badge">
            <img src=${p.logo} alt=${`${p.title} emblem`} />
          </span>
        `}
      </div>
      <h3 class="pillar-title">${p.title}</h3>
      <div class="pillar-stat">${p.frontStat}</div>
      <p class="pillar-summary">${p.frontSummary}</p>
      <span class="pillar-hint">Click card to flip ↻</span>
    </div>`;
}

function PillarBack({ p }) {
  return html`
    <div class="pillar-back" style=${{ backgroundColor: p.accent }}>
      <span class="pillar-back-eyebrow">${p.index}</span>
      <h4 class="pillar-back-title">${p.backTitle}</h4>
      <ul>
        ${p.backPoints.map((pt, i) => html`<li key=${i}>${pt}</li>`)}
      </ul>
      <div class="pillar-back-actions">
        <span class="pillar-back-hint">Click to return ↺</span>
        <a
          href=${p.url}
          target="_blank"
          rel="noopener noreferrer"
          class="pillar-back-link"
          onClick=${(e) => e.stopPropagation()}
        >
          ${p.urlLabel}
        </a>
      </div>
    </div>`;
}

export function Pillars() {
  return html`
    <section class="pillars-wrap" id="about">
      <div class="section">
        <p class="section__eyebrow reveal">// Three pillars of scholarship</p>
        <h2 class="section__title reveal delay-1">Infrastructure, Advocacy & Campus</h2>
        <p class="section__lead reveal delay-2">
          Move your cursor across each frosted volume or click to flip for verified holdings, moot honours, and official portal links.
        </p>
        <div class="pillars-grid">
          ${PILLARS_3D.map((p, i) => html`
            <div key=${p.id} class="reveal delay-${i + 1}" style=${{ height: '430px' }}>
              <${TiltedCard}
                containerHeight="430px"
                containerWidth="100%"
                imageHeight="430px"
                imageWidth="100%"
                captionText=${p.caption}
                showTooltip=${false}
                backContent=${html`<${PillarBack} p=${p} />`}
                flipOnClick=${true}
                scaleOnHover=${1.02}
                rotateAmplitude=${9}
                glare=${0.32}
                glareColor="#ffffff"
                shadow=${0.28}
              >
                <${PillarFront} p=${p} />
              </${TiltedCard}>
            </div>`)}
        </div>
      </div>
    </section>`;
}
