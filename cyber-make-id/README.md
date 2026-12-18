# Cyber Make ID · Velocity Town Hall

An instant cyberpunk persona generator for Make's 10th year. Answer five questions, get one of four archetypes (Signal, Glitch, Cipher, Fixer), and download an official Cyber Make ID card with your 2027 prophecy.

Fully client-side: React 19 + Vite 8 + Tailwind CSS 4 + lucide-react + html-to-image. No backend, no database, no tracking. Uploaded photos never leave the browser.

## Run locally

Requires Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev       # http://localhost:5173
npm run lint
npm run build     # outputs to dist/
npm run preview   # serve the production build
```

## Deploy to Vercel

The repo includes [`vercel.json`](./vercel.json), so no dashboard settings are needed: Vite preset, `npm ci`, `npm run build`, output `dist/`, long-cache headers on hashed assets, and basic security headers.

### Option A — Git import (recommended)

1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. In Vercel: **Add New → Project → Import** the repo. Keep the detected settings.
3. Deploy. Every push to the default branch redeploys; pull requests get preview URLs.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel          # preview deployment
vercel --prod   # production deployment
```

### Link previews (Open Graph)

`index.html` contains `__SITE_URL__` placeholders that are replaced at build time (see `vite.config.js`), because Slack/Teams/X need absolute image URLs:

- On Vercel, the project's production domain (`VERCEL_PROJECT_PRODUCTION_URL`) is used automatically.
- For a custom domain, set the environment variable `SITE_URL=https://your-domain.com` in the Vercel project settings.
- Locally the placeholders become relative paths.

The preview image is [`public/og.png`](./public/og.png) (1200×630).

## Project structure

```
src/
  data/archetypes.js        quiz questions, archetypes, scoring, fortunes
  App.jsx                   flow: landing → quiz → (tie-breaker) → decrypt → result
  components/IdCard.jsx     card shell: Office/Overdrive toggle, PNG export
  components/card/          OfficeBadge, OverdriveBadge and shared card parts
  components/Dossier.jsx    archetype file on the result screen
  components/TieBreaker.jsx 2–2 "Signal Conflict" screen
  components/ArchetypeLineup.jsx
  components/PhotoPicker.jsx  optional photo (cropped to 512px JPEG in-browser)
  index.css, styles/        design system (chrome, holo, glass, glitch)
```
