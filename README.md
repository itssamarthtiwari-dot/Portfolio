# Samarth Tiwari — Portfolio

A personal portfolio documenting Samarth Tiwari’s interests, personal projects and learning journey.

The site is built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide icons. It uses a light Arctic Blue visual system, responsive layouts and motion that respects reduced-motion preferences.

## Pages

- **Home** — introduction, capabilities and interests, selected work, milestones, YouTube and contact.
- **About** — a personal introduction and current learning journey.
- **Thoughts** — evolving field notes and questions about technology, creativity and learning.
- **Static Apex** — an early concept page with a blue animated particle field.

## Run locally

Requirements: Node.js 20.19+ and npm.

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`.

## Content and links

- Contact email: `getsamarthtiwari@gmail.com` (configured in `src/lib/data.ts`).
- YouTube: [@itssamarthtiwari](https://www.youtube.com/@itssamarthtiwari).
- Static Apex is an exploratory concept, not a released product.
- The milestones section records personal project progress only. No awards, qualifications or professional experience are claimed.

Update project descriptions and links in `src/App.tsx`, and shared focus areas/contact details in `src/lib/data.ts`. Add achievements only when they can be verified and described accurately.

## Deployment

This repository is configured for a static Vite build. Vercel and Netlify configuration files are included. Deployments are intentionally not triggered by this update; publish only when explicitly requested.

## Project structure

```text
src/
  App.tsx       Page composition and content
  index.css     Design tokens, responsive styling and motion
  lib/data.ts   Focus areas and contact details
  main.tsx      React entry point
public/
  favicon.svg
  icon.svg
  site.webmanifest
  sitemap.xml
  robots.txt
  404.html
```
