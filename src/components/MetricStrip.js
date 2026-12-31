// MetricStrip.js — Liquid glass animated stat counters with clickable links
import React, { useRef, useState, useEffect } from 'react';
import htm from 'htm';
import CountUp from './reactbits/CountUp.js';
import { HERO_METRICS } from '../data/nluoData.js';

const html = htm.bind(React.createElement);

export function MetricStrip() {
  const stripRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return html`
    <div class="metric-strip" ref=${stripRef} aria-label="Key university metrics">
      <div class="metric-strip__inner">
        ${HERO_METRICS.map((m, i) => {
          const isExt = m.href && m.href.startsWith('http');
          return html`
            <a
              key=${m.label}
              href=${m.href}
              target=${isExt ? '_blank' : undefined}
              rel=${isExt ? 'noopener noreferrer' : undefined}
              class="metric-strip__item"
            >
              <div class="metric-strip__num">
                ${visible
                  ? html`<${CountUp} from=${0} to=${m.value} duration=${1.4 + i * 0.15} trigger="load" />`
                  : html`<span>${m.value}</span>`}
                <span class="metric-strip__suffix">${m.suffix}</span>
              </div>
              <div class="metric-strip__label">${m.label}</div>
            </a>`;
        })}
      </div>
    </div>`;
}
