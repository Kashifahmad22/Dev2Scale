---
name: motion-system
description: Motion and interaction rules for the Dev2Scale site — the site-wide Three.js world and its fallbacks, scroll-driven scenes, the process arc, visitor-driven switches, reduced-motion rules and hydration safety. Use when adding or changing any animation, 3D scene, scroll effect, hover effect or interactive visual.
---

# Motion system

## The idea
The whole site is one Three.js world (founder decision, December 2026). The five pieces of the logo
and a field of shards travel with the visitor: they break apart where we talk about problems,
assemble where we talk about the system, and fly to new places on page change. The scene carries
the show; text, evidence and forms stay plain HTML and never wait for it.

## The world (`src/components/world`)
| Scene | Looks like | Used for |
| --- | --- | --- |
| `mark` | assembled logo | home hero, system core, about, contact, closing CTA |
| `scatter` | pieces adrift, ember falling | problems, 404 |
| `hub` / `steps` | five pieces on rings / on a staircase | services / process |
| `page` / `loop` / `voice` / `chart` | shards build a web page, an endless loop, a speaking sphere, columns | one per service |
| `gallery` | real screenshots on a turning drum | work, home, eCommerce |
| `orbit` | pieces circle an element | case-study heroes |
| `streams` / `wave` / `helix` / `frame` | margins only | ambient, behind text |

Around it: `data-tilt` cards lean to the pointer, `.world-rise` cards swing up on scroll (movement
only, never opacity), and the process arc (`home/ArcDial`) turns with the scroll.

### WebGL rules
1. `WorldLoader` loads the chunk after `window.load` on desktop, on the first scroll or tap on phones.
2. Refused under reduced motion, data saver, software GPUs, lost context or any error: each
   `WorldSlot` then keeps its poster. The page must read complete without 3D.
3. One canvas for the whole site, in the layout. Never add a second one.
4. Everything is procedural except the gallery, which shows real screenshots through the image
   optimiser. No model or HDR downloads, no post-processing. `dpr` capped at 1.5 (1.25 on phones) and
   dropped to 1 by `PerformanceMonitor`.
5. No allocations inside `useFrame`; poses write into reused objects. Dispose what you create.
6. Loose shards and pieces stay outside `view.column`, so nothing sits behind running text.
7. The `chart` scene is a picture, not data: never label it with numbers.
8. Test with software rendering refused (the default in CI) *and* with it forced on.
9. Native scrolling only. Never intercept the wheel.

## Verbs for the other pages
| Verb | Means | Where |
| --- | --- | --- |
| **Switch** | the visitor changes state (tabs, disclosure, accordion, filter) | demos, galleries, FAQ, industry filter |
| **Play** | a short sequence that shows progress, can be paused and stops at the end | demos, solutions hero illustration |
| **Respond** | hover/focus feedback, 150–300ms | buttons, links, cards |

Apart from the world behind it, page content is still. `ui/Reveal` wrappers are static markup.

## Implementation
1. **CSS first.** Tailwind transitions and the keyframes in `tailwind.config.ts`. `framer-motion` is
   allowed only in `home/DialMotion`, which loads on demand.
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
- Check with `prefers-reduced-motion: reduce` emulated: no hydration warnings, final states shown.
- A tab strip wraps; it never needs sideways scrolling to reveal an option.
- Run axe after scrolling the whole page.
- Never run `npm run build` while the user's `npm run dev` is running on :3000 (shared `.next`).
