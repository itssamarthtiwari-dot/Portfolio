# Project memory

## Product intent & audience

- Personal portfolio/brand site for Samarth Tiwari ("futuristic digital headquarters"), targeting visitors assessing him as an AI/tech/entrepreneurship builder; intended for deployment at samarthtiwari.com.
- Positioning is aspirational and honest: projects are in-development/concept; future timeline items are explicitly aspirations — never fabricate success or fake links.
- Vite + React + TypeScript SPA with a full 3D interactive experience (Three.js / React Three Fiber + Drei), Framer Motion, Tailwind, lucide-react icons, `@/` path alias.
- Quality bar raised to Awwwards-level: audit-driven upgrades to hero scene, typography, scroll storytelling, and performance.

## Brand personality & voice

- Serious, ambitious, forward-looking; "curious by nature, builder by choice."
- Copy uses exact supplied personal text; confident, minimal, no fluff or invented credentials.
- Section headlines are uppercase statements (e.g. "THINK BIG. START SMALL. BUILD RELENTLESSLY.").

## Visual design & UX direction

- Aesthetic: dark futuristic, deep metallic materials, subtle blue energy accents, particle environments, depth and glow.
- Hero 3D centerpiece (v2, audit rebuild): liquid-metal heart inside faceted crystal shell, breathing edge cage, inner glow halo, two energy rings with traveling pulse beads + additive glow, three satellites at varied inclinations with halos, two parallax particle layers plus sparkle motes, cinematic spotlight setup, mouse-driven camera drift for real depth.
- Lighting is fully procedural (no runtime environment-map fetch) so it loads instantly and works offline.
- Hero content: per-line mask-reveal headline, scrolling role rotator, parallax on 3D layer, hero fades out on scroll-leave.
- Motifs: 3D tilt cards with cursor-tracked glow, magnetic buttons, sliding nav underline, frosted-glass nav on scroll, oversized animated typography, scroll-filling timeline progress line, hover-animated focus tiles with oversized numerals.
- Custom cursor (v2 rebuild, professional style): precision dot at exact pointer + trailing ring with smooth lag; ring expands with faint blue tint over interactive elements, morphs to thin text-selection bar over text inputs, subtle contraction on click; thin white borders at rest, no glow/novelty. Hidden on touch devices, fades on window-leave, disabled under reduced-motion.
- Cursor-reactive page background (owner request): a large (~440px) soft blue-violet ambient glow beneath all page content that trails the pointer with an extra layer of lag, gently lighting the background as the cursor moves — "torch passing over a dark surface." Runs in the same animation loop as the cursor dot/ring for fluid sync; subtle tint (doesn't wash out content); fades on window-leave; off on touch devices and under reduced-motion.
- Project cards: per-project cover art with blueprint grid, oversized numerals brightening on hover, image-scale hover, unique colored status chips; first card spans two columns for hierarchy.
- About scene: polished reflective metal blocks, glowing "current focus" block, orbiting light with additive halo.
- Page-top scroll progress bar; contact panel has top-edge accent line and directional arrows on social buttons.
- Motion philosophy: subtle, purposeful; full `prefers-reduced-motion` support (including camera drift, role rotator, cursor, background glow); graceful static fallback when WebGL unavailable.
- Mobile is intentionally designed: scaled-down 3D, animated overlay menu, touch-friendly, no horizontal overflow.

## Decisions, constraints & rationale

- Pinned R3F/Drei versions compatible with the installed React (avoids React 19 peer conflicts).
- 3D scene is lazy-loaded below the critical path so first paint stays fast.
- All contact/social links are clearly marked editable placeholders (no invented URLs/emails).
- Honest status badges on project cards; dashed styling + "aspiration" labels for future timeline milestones.
- Cursor redesigned per owner feedback: original style rejected as unprofessional; replaced with restrained dot-and-ring pattern used on high-end sites.
- Background glow added per owner request to make cursor movement affect the page beneath it; kept subtle and single animation-loop shared with cursor layers for smoothness/perf.
- Quality gates applied each turn: TypeScript, lint, and production build must pass; all buttons/nav links verified to scroll to real sections; no dead buttons. (One transient "missing file" false alarm was verified — file existed and build passed.)

## Open questions & assumptions

- Real email address and social profile URLs (LinkedIn, YouTube, GitHub, Instagram) still needed from owner.
- No live project links exist yet; optional links remain placeholders until provided.
- Exact dates/details for "The Journey" timeline milestones were not supplied; present stages are generic phases (exploring, learning to build with AI, etc.).