# Shloka Deep — Developer Portfolio

A minimal, dark-first portfolio for [EventfulLiasion](https://github.com/EventfulLiasion)
(Shloka Deep), built with **Next.js 16, TypeScript, React 19 and Tailwind CSS v4**.
No UI framework, no animation library — just hand-written components.

## What’s inside

- **Hero** — headline, terminal-style summary card, links to work + GitHub
- **All work** — all 10 public repositories (OpsFlow, minecraft-lite,
  Pulse Redis Clone, PulseForge, chess engine, CP Profile Explorer, retro FPS,
  TubeFetch, doc-intelligence, AegisOps) with verified descriptions, tech
  labels, GitHub links and live/playable demos only where they exist
- **About, Skills, Contact** — concise, no invented experience or stats
- Dark theme by default with a light-theme toggle (persisted in `localStorage`)
- Responsive, keyboard-navigable, `prefers-reduced-motion` respected

## Run locally

Requires Node.js 18+.

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint      # eslint
npx tsc --noEmit  # type-check
npm run build     # production build
npm start         # serve the production build
```

## Make it yours

All editable content lives in three files — no CMS needed:

| File | What to edit |
|---|---|
| `src/data/site.ts` | Name, GitHub URL, email, phone, LinkedIn, LeetCode |
| `src/data/projects.ts` | Add/reorder projects — copy one entry, keep details verifiable |
| `src/data/skills.ts` | Skill groups derived from the projects |

## Deploy

**Vercel (recommended):** push this folder to a Git repo, import it in
[Vercel](https://vercel.com/new), keep the defaults (`npm run build`).
Every push redeploys automatically.

**Any static/Node host:** `npm run build && npm start` serves the
production build on port 3000. Set `PORT` to change it.

## Project structure

```text
portfolio/
  src/
    app/
      layout.tsx    metadata, fonts, theme init script
      page.tsx      section composition
      globals.css   Tailwind v4 theme, reveal + hero-grid styles
    components/     SiteHeader, Hero, Projects, About, Skills, Contact, …
    data/           site.ts, projects.ts, skills.ts
```
