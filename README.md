# Photo Portfolio

A modern photographer portfolio SPA with dark/light theme, filterable gallery, and a scalable architecture designed for future AI, booking, and CMS extensions.

**Live:** _coming soon_

---

## Stack

| | |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite |
| Styling | CSS Modules + CSS custom properties |
| State | Zustand |
| Theme | `data-theme` attribute, persisted to `localStorage` |

## Features

- **Dark / Light theme** — dark violet default, warm cream light, zero flash on load (FOWT fix)
- **Filterable gallery** — masonry CSS columns, animated filter transitions
- **Scroll-reveal sections** — `IntersectionObserver`-based reveal on scroll
- **Responsive** — mobile-first, hamburger nav on small screens
- **Lazy loading** — About, Gallery, Contact code-split via `React.lazy`
- **Contact form** — wired to a service stub, ready for Formspree / backend

## Quick Start

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview build |
| `npm run lint` | ESLint |
| `npm run type-check` | TypeScript check |
| `npm run format` | Prettier |

## Project Structure

```
src/
  features/          # Page sections — each owns its TSX + CSS module
    hero/
    about/
    gallery/
    contact/
  components/
    ui/              # Button, Input, SectionWrapper, ThemeToggle
    layout/          # Header, Footer
  hooks/             # useTheme, useIntersectionObserver, useScrollSpy
  stores/            # Zustand: theme (+ future auth, booking, cart)
  services/          # Typed stubs ready to implement
    ai-service       # Chat assistant / image tagging
    booking-service  # Session booking + availability
    cms-service      # Contentful / Sanity content
    analytics-service
    contact-service
  models/            # TypeScript interfaces
  data.ts            # All static content — swap for CMS calls later
  styles/
    variables.css    # Full design system as CSS custom properties
    global.css       # Body, typography, keyframes
    reset.css        # CSS reset
```

## Customisation

All content lives in [`src/data.ts`](src/data.ts) — name, bio, gallery items, social links, contact details. Edit there to make it your own.

Theme tokens are in [`src/styles/variables.css`](src/styles/variables.css) under `[data-theme='dark']` and `[data-theme='light']`.

## Environment

Copy `.env.local.example` → `.env.local` (when adding integrations):

```
VITE_GROQ_API_KEY=   # AI chat assistant
```
