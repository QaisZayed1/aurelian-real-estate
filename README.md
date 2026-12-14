# Aurelian — Luxury Real Estate Website

A 10-page luxury real estate website for a fictional Chicago brokerage, designed and built from scratch with semantic HTML, modern CSS and vanilla JavaScript. No frameworks, no build step, no external requests.

**Concept project.** Aurelian, its advisors, listings and prices are fictional.

## Pages

| Page | Highlights |
| --- | --- |
| `index.html` | Full-screen hero, Buy/Rent search with tabs, featured listings, neighborhood slider, testimonial carousel |
| `buy.html` / `rent.html` | Live filtering (neighborhood, type, bedrooms, dual-handle price slider), sorting, grid/list view, removable filter chips, URL-synced filters, mobile filter drawer |
| `property.html` | Photo gallery with keyboard + swipe lightbox, tabs, generated floor plans, mortgage calculator with live donut chart, viewing request form, similar homes |
| `developments.html` | Construction progress bars, milestone timelines, availability tables per tower |
| `neighborhoods.html` | Interactive SVG map with market stats per neighborhood |
| `agents.html` / `agent.html` | Advisor directory with area, language and name filters; profile pages with listings and reviews |
| `insights.html` | Featured report, category filters, interactive price-index chart with tooltips and toggles |
| `contact.html` | 3-step valuation wizard with validation, instant estimate and summary; office cards |

## Technical notes

- **Responsive from 320px to 4K.** Fluid `rem` system: 16px up to 1440px, then the layout scales with the viewport so large screens keep the same composition.
- **Cross-browser tested** in Chrome, Edge, Firefox and Brave, with zero console errors.
- **Accessible:** skip link, landmarks, ARIA tabs, focus management for menu and lightbox, keyboard support, `prefers-reduced-motion`.
- **Fast:** WebP images with responsive sizes, lazy loading, self-hosted WOFF2 fonts, ~30 KB of CSS + JS gzipped, no libraries.
- **Works offline:** open `index.html` directly, or serve the folder with any static host.

## Run locally

Open `index.html` in a browser, or:

```bash
npx serve .
```

## Credits

- Photography: [Unsplash](https://unsplash.com) via [Lorem Picsum](https://picsum.photos) (Unsplash License)
- Typefaces: Cormorant Garamond and Manrope (SIL Open Font License)

Design and development by Qais Zayed.
