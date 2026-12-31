# National Law University Odisha (NLUO) — Redesigned Website

A classic academic, minimal **Liquid Glass** redesign of the [National Law University Odisha](https://nluo.ac.in) website featuring interactive 3D elements, official university & centre logos, and reactive pointer-tracking glass surfaces.

## Highlights
- **Interactive 3D Treatise Bookshelf (Three.js):** 12 floating bound legal monographs representing NLUO scholarship. Hover to preview each volume with its centre's official logo, or click any volume to jump directly to the centre's official `nluo.ac.in` webpage.
- **Liquid Glass Design System:** Layered frosted translucency (`backdrop-filter`), ambient navy/crimson/gold/river-mist refraction orbs, and pointer-tracking specular highlights across every card, pill, button, and row.
- **Official Logos & Content:** Official NLUO crest, all **21 research centre logos** with interactive discipline filters, and **6 national initiative/partner logos** sourced from `nluo.ac.in` and stored locally under `assets/`.
- **Interactive React Bits Components:** 3D tilt-and-flip `TiltedCard` pillars, cursor-reactive `SpotlightCard` programme cards, and animated `CountUp` metric counters.
- **Zero-Build Static Architecture:** React 18, `htm`, and Three.js r0.170.0 are vendored locally under `vendor/`, so it deploys directly to **GitHub Pages** with no build pipeline needed.

## Local Preview
On Windows PowerShell:
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\serve.ps1 -Port 4173
```
Then open `http://localhost:4173/`.

## Credits
Built from [Folio](https://motionsites.ai) by MotionSites · Interactive UI inspired by [React Bits](https://reactbits.dev).
