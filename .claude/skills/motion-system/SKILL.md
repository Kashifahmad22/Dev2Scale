---
name: motion-system
description: Motion and interaction rules for the Dev2Scale site — a calm, static homepage, visitor-driven switches elsewhere, CSS-only animation, reduced-motion rules and hydration safety. Use when adding or changing any animation, scroll effect, hover effect or interactive visual.
---

# Motion system

## Why motion exists here
The site is **calm by default**. Motion is feedback for something the visitor did, or a short
demonstration they started. If an animation needs explaining, or the page works without it, leave
it out.

## The homepage does not move
- No autoplay, loops, progress bars, play/pause controls, scroll entrances or pinned scenes on `/`.
- Content is never behind a click, a hover or a sideways scroll.
- At most one journey visual on the page (the five steps in `home/ConnectedSystems`).
- The only players are demos the visitor starts (`ReceptionistDemo`), which always have pause.

## Verbs for the other pages
| Verb | Means | Where |
| --- | --- | --- |
| **Switch** | the visitor changes state (tabs, disclosure, accordion, filter) | demos, galleries, FAQ, industry filter |
| **Play** | a short sequence that shows progress, can be paused and stops at the end | demos, solutions hero illustration |
| **Respond** | hover/focus feedback, 150–300ms | buttons, links, cards |

Everything else is still. `ui/Reveal` wrappers are static markup.

## Implementation
1. **CSS only.** `framer-motion` was removed (it cost about 40 KB on every page). Use Tailwind
   transitions and the keyframes in `tailwind.config.ts`. Don't add an animation package without a
   documented reason in `CLAUDE.md`.
2. **Transform and opacity only.** Never animate layout properties on scroll.
3. **LCP:** headline and intro are never hidden behind `opacity: 0`.
4. **Hydration safety:** when reduced motion changes *what renders*, use `useSafeReducedMotion()`
   from `src/lib/useSafeReducedMotion.ts`, never `matchMedia` during render.
5. **Reduced motion:** loops stop, sequences show their final state, `ScrollProgress` is hidden.
   Use `motion-safe:` / `motion-reduce:` for CSS effects.
6. **No invented numbers in motion.** Illustrations use statuses (Booked, Scale, Stop) and carry a
   "fictional" label.
7. No scroll-jacking, no cursor followers, no autoplaying sound or video.

## QA
- `document.getAnimations()` is empty on `/` after load.
- Check with `prefers-reduced-motion: reduce` emulated: no hydration warnings, final states shown.
- A tab strip wraps; it never needs sideways scrolling to reveal an option.
- Run axe after scrolling the whole page.
- Never run `npm run build` while the user's `npm run dev` is running on :3000 (shared `.next`).
