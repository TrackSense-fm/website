# TrackSense Website

Marketing and support website for [TrackSense](https://tracksense.fm) — an iOS app that quantifies your Apple Music listening with play counts, top tracks, listening history, and milestones.

**Live site:** https://tracksense.fm

## Tech stack

- **React 19** + **TypeScript**
- **Vite** — dev server and bundler
- **Tailwind CSS v4**
- **React Router v7** — client-side routing
- **Firebase Hosting** — deployment target

## Pages

| Route | Description |
|---|---|
| `/` | Landing page (hero, feature carousel, FAQ, CTA) |
| `/privacy` | Privacy policy |
| `/support` | Support contact page |
| `/changelog` | App version history |

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start local dev server with HMR |
| `npm run build` | Type-check, bundle, and deploy to Firebase Hosting |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

> **Note:** `npm run build` runs `firebase deploy` automatically. Make sure you're authenticated (`firebase login`) before building for production.

## Project structure

```
src/
  views/          # Page-level components (Home, Privacy, Support, Changelog)
  components/
    landing/      # Sections used on the home page (Hero, Carousel, Features, FAQ, CTA)
    NavBar.tsx
    Footer.tsx
    SEO.tsx
    ...
  hooks/          # Custom React hooks
public/           # Static assets (favicon, og-image, sitemap, robots.txt)
```

## Deployment

The site is hosted on Firebase Hosting. Deployments happen automatically as part of `npm run build`. To deploy manually:

```bash
firebase deploy --only hosting
```
