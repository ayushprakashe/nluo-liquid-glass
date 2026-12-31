import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import htm from 'htm';

const html = htm.bind(React.createElement);
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
const clamp01 = value => Math.min(1, Math.max(0, value));

const EASINGS = {
  linear: t => t,
  easeOut: t => 1 - Math.pow(1 - t, 3),
  expo: t => (t >= 1 ? 1 : (1 - Math.pow(2, -10 * t)) / (1 - Math.pow(2, -10)))
};

export default function CountUp({
  to,
  from = 0,
  delay = 0,
  duration = 1.6,
  className = '',
  style,
  separator = '',
  prefix = '',
  suffix = '',
  easing = 'expo',
  trigger = 'view'
}) {
  const ref = useRef(null);
  const textRef = useRef(null);
  const startedRef = useRef(false);
  const [inView, setInView] = useState(trigger === 'load');

  const formatValue = useCallback(
    latest => {
      const rounded = Math.round(latest);
      const intStr = separator
        ? String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, separator)
        : String(rounded);
      return `${prefix}${intStr}${suffix}`;
    },
    [separator, prefix, suffix]
  );

  useEffect(() => {
    if (trigger === 'load') {
      setInView(true);
      return undefined;
    }
    const el = ref.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [trigger]);

  useIsoLayoutEffect(() => {
    if (!startedRef.current && textRef.current) {
      textRef.current.textContent = formatValue(from);
    }
  }, [from, formatValue]);

  useEffect(() => {
    if (!inView || startedRef.current) return undefined;
    startedRef.current = true;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      if (textRef.current) textRef.current.textContent = formatValue(to);
      return undefined;
    }

    const easeFn = EASINGS[easing] || EASINGS.expo;
    const totalMs = Math.max(100, duration * 1000);
    const delayMs = Math.max(0, delay * 1000);
    let raf = 0;
    let startTime = 0;

    const tick = now => {
      if (!startTime) startTime = now + delayMs;
      if (now < startTime) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const u = clamp01((now - startTime) / totalMs);
      const val = from + (to - from) * easeFn(u);
      if (textRef.current) textRef.current.textContent = formatValue(val);
      if (u < 1) {
        raf = requestAnimationFrame(tick);
      } else if (textRef.current) {
        textRef.current.textContent = formatValue(to);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, from, to, delay, duration, easing, formatValue]);

  return html`
    <span className=${className} ref=${ref} style=${{ fontVariantNumeric: 'tabular-nums', ...style }}>
      <span ref=${textRef}>${formatValue(from)}</span>
    </span>
  `;
}
