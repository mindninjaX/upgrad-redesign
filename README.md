# upGrad Homepage Redesign

A conversion-focused redesign of upGrad's homepage, category, and course pages.
Built to lift clarity, trust, engagement, and conversions while staying true to
upGrad's red-on-light brand.

**Live:** https://mindninjax.github.io/upgrad-redesign/

## What's inside

- **Home** — goal-first hero that resolves to a matched program, front-loaded
  proof, real institute + employer logos, learner stories, and a low-friction
  career-counselling lead form.
- **Category** — lead-first hero, a real filter, and the institute-program grid.
- **Course** — a full program page (IIT Kharagpur · Building AI Products, Systems
  & Services): highlights, credential, a module-by-module curriculum, faculty,
  a real-projects portfolio, capstone, and the verified "How upGrad supports you"
  block.

Every CTA opens a DPDP-compliant lead-capture modal. Content marked *illustrative*
is a placeholder to be pinned to upGrad's own published figures.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Headless UI.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build            # standard build (e.g. Vercel)
PAGES=1 npm run build    # static export for GitHub Pages (outputs ./out)
```
