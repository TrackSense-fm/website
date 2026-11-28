# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start Astro dev server at http://localhost:4321
npm run build    # Static build to dist/ (no deploy)
npm run deploy   # Build + Firebase Hosting deploy
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```

## Architecture

Static marketing site for the TrackSense iOS app. No backend — all content is hardcoded.

**Stack:** Astro 5 (`output: 'static'`) with React 19 islands, TypeScript (strict), Tailwind CSS v4 (via the Vite plugin), Firebase Hosting.

**Routing** is file-based — each file in `src/pages/` is a route:
- `index.astro` — Home (hero, pillars, features, FAQ, CTA)
- `features.astro`, `stats.astro` — feature pages (use React islands via `client:` directives)
- `changelog.astro` — Release history timeline
- `privacy.astro`, `support.astro`, `feedback.astro`

**Layout:** `src/layouts/Base.astro` wraps every page and owns the `<head>`: title, description, Open Graph tags, canonical URL and the Schema.org JSON-LD.

**Components:** prefer `.astro` components (static, no JS shipped). Use `.tsx` only where a section needs client-side interactivity (e.g. `landing/Carousel.tsx`, `views/Features.tsx`), and hydrate it with a `client:` directive. Reusable UI lives in `src/components/`, landing page sections in `src/components/landing/`.

**Animations:** `src/hooks/useInView.ts` wraps `IntersectionObserver` for scroll-triggered animations in React islands.

**Styling:** Tailwind utility-first with custom classes (`.ts-purple`, `.ts-bg-purple`, `.safe-area`) and CSS animations (`fadeUp`, `fadeIn`) defined in `src/index.css`. Primary brand color is `#31326F`. Max content width is `920px` (`.safe-area` or `max-w-[920px]`).

**Deployment:** `npm run build` writes static HTML to `dist/`, which `npm run deploy` publishes to Firebase Hosting.

## TypeScript

`tsconfig.json` enforces `noUnusedLocals` and `noUnusedParameters`.
