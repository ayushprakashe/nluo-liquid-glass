// main.js — React 18 entry point + scroll reveal + reactive liquid glass physics
import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.js';
import { initPageReveal } from './hooks/useScrollReveal.js';
import { initReactiveGlass } from './hooks/useReactiveGlass.js';

function bootstrap() {
  const root = document.getElementById('root');
  if (!root) return;
  createRoot(root).render(React.createElement(App));
  requestAnimationFrame(() => {
    setTimeout(() => {
      initPageReveal();
      initReactiveGlass();
    }, 80);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
