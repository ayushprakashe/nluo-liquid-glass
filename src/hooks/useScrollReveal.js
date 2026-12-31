// useScrollReveal.js — IntersectionObserver-based reveal hook
// Works without JSX/build step; plain ES module

export function useScrollReveal(options = {}) {
  const { threshold = 0.12, once = true } = options;

  // Returns a callback ref that adds/removes 'visible' class
  function attachReveal(el) {
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (once) obs.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove('visible');
          }
        });
      },
      { threshold }
    );
    obs.observe(el);
    el._revealObs = obs;
  }

  function detachReveal(el) {
    if (el && el._revealObs) {
      el._revealObs.disconnect();
      delete el._revealObs;
    }
  }

  return { attachReveal, detachReveal };
}

// Utility: attach to all .reveal elements on the page (vanilla approach)
export function initPageReveal(threshold = 0.12) {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    },
    { threshold }
  );
  els.forEach((el) => obs.observe(el));
}
