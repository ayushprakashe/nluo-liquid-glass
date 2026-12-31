// Footer.js — Liquid glass dark footer with official NLUO crest & official partner logos
import React from 'react';
import htm from 'htm';
import CrestSvg from './CrestSvg.js';
import { UNIVERSITY, ACCREDITATIONS, PARTNER_LOGOS } from '../data/nluoData.js';

const html = htm.bind(React.createElement);

const QUICK_LINKS = [
  { label: 'About NLUO', href: 'https://nluo.ac.in/about/' },
  { label: 'Admissions (CLAT)', href: 'https://consortiumofnlus.ac.in/' },
  { label: 'Academic Programmes', href: '#programmes' },
  { label: 'The Moot Society', href: 'https://nluo.ac.in/the-moot-society/' },
  { label: 'Research Centres', href: '#research' },
  { label: 'Library Portal', href: 'https://nluo.ac.in/library/' },
  { label: 'Official Website', href: UNIVERSITY.officialUrl },
  { label: 'Contact Registrar', href: 'mailto:registrar@nluo.ac.in' },
];

const SOCIAL_ICONS = {
  Facebook: html`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
  Instagram: html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  'X / Twitter': html`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  YouTube: html`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.41 19.1C5.12 19.56 12 19.56 12 19.56s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.4z"/><polygon fill="#0d0d0c" points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>`,
};

export function Footer() {
  return html`
    <footer class="footer" id="contact">
      <div class="footer__inner">
        <div class="footer__partners">
          <div class="footer__col-title">Official Affiliations & National Initiatives</div>
          <div class="footer__partners-row">
            ${PARTNER_LOGOS.map(p => html`
              <a key=${p.name}
                 href=${p.href}
                 target="_blank"
                 rel="noopener noreferrer"
                 class="footer__partner"
                 title=${p.name}>
                <img src=${p.src} alt=${p.name} loading="lazy" />
              </a>`)}
          </div>
        </div>

        <div class="footer__top">
          <div class="footer__brand">
            <div class="footer__brand-row">
              <${CrestSvg} size=${52} framed=${true} />
              <div>
                <div class="footer__name">${UNIVERSITY.fullName}</div>
                <div class="footer__motto">“${UNIVERSITY.mottoSanskrit}” — ${UNIVERSITY.mottoEnglish}</div>
              </div>
            </div>
            <div class="footer__contact">
              <span>${UNIVERSITY.campusName}</span>
              <span>${UNIVERSITY.address}</span>
              <span>Main: <a href=${`tel:${UNIVERSITY.phone.replace(/\s+/g, '')}`}>${UNIVERSITY.phone}</a> · Admissions: <a href=${`tel:${UNIVERSITY.admissionsPhone.replace(/\s+/g, '')}`}>${UNIVERSITY.admissionsPhone}</a></span>
              <div class="footer__emails">
                ${UNIVERSITY.emails.map(item => html`
                  <div key=${item.email} class="footer__email-row">
                    <span>${item.label}:</span>
                    <a href=${`mailto:${item.email}`}>${item.email}</a>
                  </div>`)}
              </div>
            </div>
          </div>

          <div>
            <div class="footer__col-title">Navigation</div>
            <nav class="footer__links" aria-label="Footer links">
              ${QUICK_LINKS.map(l => html`
                <a key=${l.label} href=${l.href} target=${l.href.startsWith('http') ? '_blank' : undefined} rel=${l.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                  ${l.label}
                </a>`)}
            </nav>
          </div>

          <div>
            <div class="footer__col-title">Official Channels</div>
            <div class="footer__socials">
              ${UNIVERSITY.socials.map(s => html`
                <a key=${s.label} href=${s.href} target="_blank" rel="noopener noreferrer" class="footer__social" aria-label=${s.label}>
                  ${SOCIAL_ICONS[s.label]}
                  <span>${s.label}</span>
                </a>`)}
            </div>
          </div>
        </div>

        <div class="footer__badges">
          ${ACCREDITATIONS.map(a => html`
            <a
              key=${a}
              href="https://nluo.ac.in/about/"
              target="_blank"
              rel="noopener noreferrer"
              class="footer__badge"
            >
              ${a}
            </a>`)}
        </div>

        <div class="footer__bottom">
          <span>© 2026 ${UNIVERSITY.fullName}. Established by Odisha Act 4 of 2008.</span>
          <span>
            Built from <a href="https://motionsites.ai" target="_blank" rel="noopener noreferrer">Folio</a> by <a href="https://motionsites.ai" target="_blank" rel="noopener noreferrer">MotionSites</a> · Interactive UI via <a href="https://reactbits.dev" target="_blank" rel="noopener noreferrer">React Bits</a>
          </span>
        </div>
      </div>
    </footer>`;
}
