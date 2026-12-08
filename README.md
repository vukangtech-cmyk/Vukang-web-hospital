# Vukang Hospital — Immersive 3D website (prototype)

React 19 + TypeScript + Vite + Tailwind 4 + Framer Motion (`motion`) + GSAP ScrollTrigger + React Three Fiber / drei.

```
npm install
npm run dev      # http://localhost:3000
npm run lint     # tsc --noEmit
npm run build
```

## What's new (immersive layer)
- `src/components/ImmersiveHome.tsx` — new home: Hero (3D campus) → Environment → Tech (scroll-linked 3D) → Anatomy/specialties → Services bento → Doctors → Contact.
- `src/components/immersive/*` — scenes (`*Scene.tsx`), static SVG fallbacks (`Fallbacks.tsx`), lazy `SceneFrame`.
- `src/hooks/useCapabilities.ts` — WebGL / reduced-motion / low-power detection. 3D mounts only when in view and the device allows it; otherwise a static SVG is shown. QA overrides: `?3d=on` / `?3d=off`.
- `src/siteConfig.ts` — **single source for hospital contact data. All values are `null` (unverified) and render as visible `[Placeholder]` badges.**
- Existing tabs (services, doctors, reviews, contact, booking, patient portal) are preserved.

## Content rules (do not break)
Nothing about a real hospital (name, address, phone, hours, doctors, equipment, certifications, statistics) may be published until the hospital supplies and approves it. 3D scenes are **illustrative procedural models**, not real buildings/equipment; the UI says so. Doctors in `src/data.ts` are **sample entries**, not real people.

## Before any public launch (NOT production-ready)
See [SECURITY_NOTES.md](./SECURITY_NOTES.md). In short: no backend, no real authentication, `localStorage` only.
