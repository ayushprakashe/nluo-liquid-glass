// CampusGallery.js — Liquid glass architectural showcase featuring official NLUO Main Gate & Campus photos
import React from 'react';
import htm from 'htm';

const html = htm.bind(React.createElement);

const GALLERY_ITEMS = [
  {
    src: './assets/campus/library.jpg',
    eyebrow: 'Knowledge Landmark',
    title: 'The NLUO Law Library',
    caption: 'Multi-storey reading sanctuary & digital legal archive inaugurated September 2023.',
    url: 'https://nluo.ac.in/library/',
    alt: 'National Law University Odisha Library building with I love NLUO sign'
  },
  {
    src: './assets/campus/campus-life.jpg',
    eyebrow: 'Residential Life',
    title: 'Courts, Hostels & Kathajodi Greens',
    caption: 'Floodlit basketball courts, sports complexes, and self-contained residential blocks.',
    url: 'https://nluo.ac.in/our-campus/',
    alt: 'NLUO basketball courts and residential hostel buildings'
  },
  {
    src: './assets/campus/academic.jpg',
    eyebrow: 'Academic Tradition',
    title: 'Convocation & Judicial Excellence',
    caption: 'Graduating cohorts honoured by the Hon’ble Visitor, Chancellor, and Supreme Court Justices.',
    url: 'https://nluo.ac.in/about/',
    alt: 'NLUO convocation ceremony degree presentation'
  }
];

export function CampusGallery() {
  return html`
    <section class="campus-wrap" id="campus" aria-label="Kathajodi Campus Gallery">
      <div class="section">
        <p class="section__eyebrow reveal">// Kathajodi Campus · Naraj, Cuttack</p>
        <h2 class="section__title reveal delay-1">Inside the University</h2>
        <p class="section__lead reveal delay-2">
          A 50-acre riverfront campus uniting Odisha’s architectural heritage with modern legal scholarship.
        </p>

        <a
          href="https://nluo.ac.in/our-campus/"
          target="_blank"
          rel="noopener noreferrer"
          class="campus-hero-card glass-reactive reveal delay-2"
        >
          <img
            src="./assets/campus/main-gate.jpg"
            alt="National Law University Odisha iconic sandstone main entry gate"
            loading="lazy"
          />
          <div class="campus-hero-card__scrim" aria-hidden="true"></div>
          <div class="campus-hero-card__caption">
            <span class="campus-caption__eyebrow">Official Entrance · Naraj Road, Cuttack</span>
            <h3 class="campus-caption__title">The Main Entry Gate</h3>
            <p class="campus-caption__text">
              The iconic carved sandstone arch welcoming scholars to National Law University Odisha.
            </p>
            <span class="campus-caption__link">Explore Campus Tour ↗</span>
          </div>
        </a>

        <div class="campus-grid">
          ${GALLERY_ITEMS.map((item, i) => html`
            <a
              key=${item.title}
              href=${item.url}
              target="_blank"
              rel="noopener noreferrer"
              class="campus-card glass-reactive reveal delay-${i + 1}"
            >
              <div class="campus-card__media">
                <img src=${item.src} alt=${item.alt} loading="lazy" />
              </div>
              <div class="campus-card__body">
                <span class="campus-card__eyebrow">${item.eyebrow}</span>
                <h3 class="campus-card__title">${item.title}</h3>
                <p class="campus-card__text">${item.caption}</p>
                <span class="campus-card__link">View Official Page ↗</span>
              </div>
            </a>`)}
        </div>
      </div>
    </section>`;
}
