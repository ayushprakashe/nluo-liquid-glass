// CrestSvg.js — Renders the official uploaded NLUO university crest logo
import React from 'react';
import htm from 'htm';

const html = htm.bind(React.createElement);

export default function CrestSvg({ size = 40, framed = false }) {
  const img = html`
    <img
      src="./assets/nluo-logo.png"
      alt="National Law University Odisha Official Crest"
      width=${size}
      height=${size}
      draggable=${false}
      style=${{
        width: `${size}px`,
        height: `${size}px`,
        objectFit: 'contain',
        display: 'block',
        flexShrink: 0
      }}
    />
  `;

  if (!framed) return img;

  return html`
    <span class="crest-medallion" style=${{ width: `${size + 16}px`, height: `${size + 16}px` }}>
      ${img}
    </span>
  `;
}
