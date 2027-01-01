// App.js — Root component: ambient liquid glass backdrop + all sections
import React from 'react';
import htm from 'htm';
import { Nav } from './components/Nav.js';
import { Hero } from './components/Hero.js';
import { MetricStrip } from './components/MetricStrip.js';
import { Manifesto } from './components/Manifesto.js';
import { CampusGallery } from './components/CampusGallery.js';
import { Pillars } from './components/Pillars.js';
import { Programmes } from './components/Programmes.js';
import { Research } from './components/Research.js';
import { Notices } from './components/Notices.js';
import { Leadership } from './components/Leadership.js';
import { Footer } from './components/Footer.js';

const html = htm.bind(React.createElement);

export function App() {
  return html`
    <${React.Fragment}>
      <div class="liquid-bg" aria-hidden="true">
        <span class="liquid-orb liquid-orb--navy"></span>
        <span class="liquid-orb liquid-orb--crimson"></span>
        <span class="liquid-orb liquid-orb--gold"></span>
        <span class="liquid-orb liquid-orb--river"></span>
      </div>
      <${Nav} />
      <main>
        <${Hero} />
        <${MetricStrip} />
        <${Manifesto} />
        <${CampusGallery} />
        <${Pillars} />
        <${Programmes} />
        <${Research} />
        <${Notices} />
        <${Leadership} />
      </main>
      <${Footer} />
      <div class="paper-grain" aria-hidden="true"></div>
    </${React.Fragment}>`;
}
