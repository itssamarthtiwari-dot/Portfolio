# Samarth Tiwari — Portfolio

Personal portfolio for **Samarth Tiwari**: AI, technology, entrepreneurship and the
journey of building what's next.

Built with React 18, TypeScript, Vite, Tailwind CSS, Framer Motion and React Three
Fiber. The 3D scenes are lazy-loaded, mount on demand and pause when off-screen.

Press **Ctrl K** (or **⌘ K**, or **/**) anywhere to open the command palette for
section jumps, email copy, link sharing and quick actions. The footer, header and
mobile menu expose the same shortcuts without hiding content behind the
interaction. Section jumps update the URL hash, so any section can be linked
directly and the browser's back button is never polluted.

The footer and command palette can share the current page through the native share
sheet, with a clipboard fallback for desktop browsers. Clipboard actions also fall
back to a legacy copy path when the async clipboard API is unavailable.


## Requirements

- Node.js **20.19+** (22 LTS recommended)
- npm 10+

## Local development

```bash
npm install
npm run dev
```

The dev server prints a local URL, normally `http://localhost:5173`.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

`npm run build` writes the production site to `dist/`.

## Editing content

Structured content — projects, journey steps, focus areas, principles, navigation
and contact links — lives in:

```text
src/lib/data.ts
```

Section headings and hero copy live in their respective components under
`src/components/sections/`.

Before public launch, update:

1. **`CONTACT.email`** — currently `hello@samarthtiwari.com`. Replace it with the
   real inbox, or remove the email buttons if the inbox is not ready. The same
   address is hardcoded in the `noscript` fallback in `index.html` and in
   `public/404.html`, so update those two as well.
2. **`CONTACT.links`** — YouTube is live. Uncomment and fill in LinkedIn / GitHub
   when ready.
3. **`index.html`** — canonical, Open Graph and Twitter URLs all assume
   `https://samarthtiwari.com`. Update them if the final domain changes.
4. **`public/sitemap.xml`** and **`public/robots.txt`** — same domain assumption.
5. **`public/og.jpg`** — 1200 × 630 share card. Regenerate it if the headline or
   branding changes.

The JSON-LD block in `index.html` describes the `Person`, `WebSite` and
`ProfilePage` and includes the YouTube profile via `sameAs`. Add other verified
profiles there as they go live.

## Deployment

The site is a static Vite build and works on any static host.

### Vercel

1. Import the repository in Vercel.
2. Framework preset: **Vite** (detected automatically).
3. Build command: `npm run build`.
4. Output directory: `dist`.

`vercel.json` already sets the build, cache and security headers, and redirects
`www.samarthtiwari.com` to the apex domain.

### Netlify

1. Import the repository in Netlify.
2. `netlify.toml` sets the build command, publish directory, Node version and the
   `www` → apex redirect.
3. Security and cache headers are read from `public/_headers` (copied to `dist`).

### Cloudflare Pages

1. Create a Pages project from the repository.
2. Build command: `npm run build`.
3. Build output directory: `dist`.
4. `public/_headers` is copied into `dist` and applied automatically.
5. Add a Redirect Rule in the Cloudflare dashboard for `www` → apex, or use the
   host's domain settings.

### Any other static host

```bash
npm run build
```

Upload the contents of `dist/` to the host. Keep `index.html` at the web root.
`public/404.html` is served automatically by hosts that support a custom 404 page
(Netlify, Cloudflare Pages, GitHub Pages).

## Security headers

`vercel.json` and `public/_headers` include:

- Content Security Policy
- HSTS
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- Strict referrer policy
- Locked-down permissions policy

The CSP allows Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`) and
inline styles required by Framer Motion. If you self-host fonts later, remove
those two origins from the policy.

## Performance and accessibility

- Three.js scenes are lazy-loaded and stop rendering when off-screen.
- All animation respects `prefers-reduced-motion`.
- Semantic landmarks, skip link, visible focus states and keyboard-trapped mobile
  menu.
- Verified with Lighthouse: 100 Accessibility, 100 Best Practices, 100 SEO.
- No horizontal overflow at mobile or desktop widths.

The only build warning is the lazy Three.js engine chunk (~220 kB gzip). It is
not part of the initial page load and is only fetched when a 3D scene mounts.

## Project structure

```text
src/
  components/
    sections/      Page sections (Hero, About, Projects, …)
    three/         Lazy-loaded React Three Fiber scenes
    ui/            Cursor, backdrop, magnetic button, scroll progress
  lib/
    data.ts        All editable content
    hooks.ts       Scroll, viewport and motion hooks
    navigation.ts  Section scrolling with shareable URL hashes
    clipboard.ts   Clipboard and native share helpers
  index.css        Theme tokens and utility classes
public/
  favicon.svg
  icon.svg
  icon-192.png
  icon-512.png
  apple-touch-icon.png
  og.jpg
  site.webmanifest
  404.html
  _headers
  robots.txt
  sitemap.xml
```
# Portfolio
