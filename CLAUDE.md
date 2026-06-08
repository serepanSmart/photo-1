# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Commands

```bash
npm run dev          # Start Vite dev server (port 5173)
npm run build        # tsc -b && vite build
npm run preview      # Preview production build locally
npm run lint         # ESLint on all TS/TSX files
npm run lint:fix     # ESLint with auto-fix
npm run type-check   # TypeScript check (no emit)
npm run format       # Prettier format
npm run format:check # Prettier check (CI-safe)
```

Pre-commit hooks (husky + lint-staged) run ESLint and Prettier automatically on staged files.

## Architecture

Photographer portfolio SPA. React 19 + TypeScript + Vite + Tailwind CSS v4.

**Entry flow:** `index.html` → `src/main.tsx` → `src/App.tsx`

**Stack:** Tailwind CSS v4 (via `@tailwindcss/vite`), Zustand for theme state.

**Feature-first folder structure:**

```
src/
  features/        # self-contained page sections (hero, about, gallery, contact)
  components/
    ui/            # shared primitives: Button, Input, SectionWrapper, ThemeToggle
    layout/        # Header, Footer
  hooks/           # useTheme, useIntersectionObserver, useScrollSpy
  stores/          # Zustand stores (theme-store — future: auth, booking, cart)
  services/        # API/service layer stubs (ai, booking, analytics, cms, contact)
  models/          # TypeScript interfaces: photographer, gallery, contact, theme
  data.ts          # static content — replace with CMS/API calls when ready
  styles/
    main.css       # Tailwind entry + @theme custom tokens + @custom-variant dark
    reset.css      # CSS reset
```

**Theme:** `@custom-variant dark (&:where(.dark, .dark *))` — applied via `.dark` class on `<html>`. Zustand store reads/writes `localStorage`. FOWT fix in `main.tsx`.

**Path alias:** `@/*` → `src/*` (tsconfig.app.json + vite.config.ts).

**Lazy loading:** About, Gallery, Contact are `React.lazy()` + `Suspense`.

## Tailwind custom tokens (src/styles/main.css)

| Token | Value | Class |
|---|---|---|
| `--color-dark-950` | `#0a0614` | `bg-dark-950` |
| `--color-dark-900` | `#110a1e` | `bg-dark-900` |
| `--color-dark-800` | `#1e1232` | `bg-dark-800` |
| `--color-cream-50` | `#faf7f2` | `bg-cream-50` |
| `--color-cream-100` | `#f0ebe0` | `bg-cream-100` |
| `--font-serif` | Playfair Display | `font-serif` |
| `--font-sans` | Inter | `font-sans` |

## Future extension points

- **AI chat / tagging**: `services/ai-service.ts` — replace stub with Groq/OpenAI
- **Booking**: `services/booking-service.ts` + `stores/booking-store.ts` (add when ready)
- **Auth / client galleries**: `stores/auth-store.ts` (protected route pattern)
- **CMS**: `services/cms-service.ts` — replace `data.ts` imports with CMS fetches
- **Analytics**: `services/analytics-service.ts` — Plausible / PostHog

## Code Style

- Strict TypeScript (`noImplicitAny`, explicit return types required by ESLint).
- `console.log` is disallowed; `console.warn` and `console.error` are allowed.
- Prettier: 80-char line width, single quotes, trailing commas (ES5), semicolons.
- Imports organized (ESLint `import` plugin enforces order).

## Custom

- Never use `any` type or `as any` type assertions. Use proper typed assertions or type guards instead.
- Never use non-null assertion `!`. Use proper checks.
- Always run TypeScript check before reporting a task as complete.
- When working with interfaces and parameters always place fields in alphabetical order, optional fields at the end: `interface Some { aField: string; bField: string; aFieldOpt?: number }`.
- Always avoid type casting, strictly avoid `as any` and `as unknown as something`.
- Don't nest ternary operators.
