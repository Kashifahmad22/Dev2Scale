---
name: motion-system
description: Motion and interaction rules for the Dev2Scale site — the WebGL hero and its fallbacks, the scroll-driven process arc, visitor-driven switches, CSS-first animation, reduced-motion rules and hydration safety. Use when adding or changing any animation, scroll effect, hover effect or interactive visual.
---

# Motion system

## Why motion exists here
The site is **calm by default**. Motion is feedback for something the visitor did, or a short
demonstration they started. If an animation needs explaining, or the page works without it, leave
it out.

## What moves on the homepage
| Piece | Driver | Fallback |
| --- | --- | --- |
| Glass mark (`home/HeroStage` → `visuals/MarkScene`) | breathing float, damped pointer tilt, about 8% depth drift with scroll, 56 motes; held at 60% opacity behind the headline (`sm` up), full strength on phones; dims as the hero leaves | `MarkPoster` SVG: reduced motion, no WebGL, lost context, any error |
| System flow (`SystemFlow`, `.flow` in globals.css) | scroll draws the wires one by one into the framed mark, lights the frame, then draws one line out that lights each outcome as it arrives; the section holds still on every device (60vh on phones, 36vh from 768px wide and 640px tall); once connected, light makes the trip on a 5s clock | full lines, still, no hold |
| Strike lines (`BeforeAfter`, `.strike` in globals.css) | CSS `animation-timeline: view()`: each line crosses out the problem and its fix slides in, forwards and back; then a spark (`.spark`) runs one line at a time in a 7.2s relay | full line, still |
| Process arc (`home/ArcDial`, `.dial` in globals.css) | scroll position, forwards and back | numbered list: reduced motion, no JS |
| Entrances (`.rise` in globals.css, on `ui/Reveal` and cards) | CSS `animation-timeline: view()`, 32px and from 80% opacity, so text never drops below AA | static with reduced motion |

- **Same animation on every device** (founder decision, December 2026): phones, tablets and older browsers
  get what desktop gets, sized for the screen, not a reduced version. `motion/ScrollDriver` drives the
  scroll-linked CSS where `animation-timeline` is missing (iOS before 26): same keyframes, paused, placed by
  `--p`. A new `animation-timeline` rule needs its `.scroll-js` twin and a `--from`/`--to` in the same change.
  Check it on a WebKit without the feature.

- Content never waits for motion: entrances start visible, and nothing autoplays.
- `.rise` owns `transform` and `opacity`. Hover lift on the same element uses the `translate` property.
- The arc uses native scrolling with a sticky stage. Never intercept the wheel.

### WebGL rules
0. **The hero holds the only canvas on the site.** A site-wide WebGL world was built and removed in
   December 2026: it made scrolling lag and felt detached from the page. Never scatter, orbit or break
   up the mark; the five pieces always read as the logo. Everything below the hero is CSS or HTML.
1. Load after `window.load` through `next/dynamic` with `ssr: false`. The headline is HTML at full
   opacity and the poster is in the server response.
2. Procedural geometry from `lib/mark.ts` only. No model or HDR downloads, no post-processing.
3. `dpr` capped at 1.5, render loop and scroll listener off once the hero is off screen; `SteadyFrames` lowers the resolution when frames run slow, delta clamped, everything disposed.
4. Test with a software GPU (the CI default) and with WebGL unavailable.

## Verbs for the other pages
| Verb | Means | Where |
| --- | --- | --- |
| **Switch** | the visitor changes state (tabs, disclosure, accordion, filter) | demos, galleries, FAQ, industry filter |
| **Play** | a short sequence that shows progress, can be paused and stops at the end | demos, solutions hero illustration |
| **Respond** | hover/focus feedback, 150–300ms | buttons, links, cards |

Everything else is still.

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
7. No `backdrop-filter` on the header or anything fixed: it forces a GPU readback on every frame.
8. No scroll-jacking, no cursor followers, no autoplaying sound or video.

## QA
- Check with `prefers-reduced-motion: reduce` emulated: no hydration warnings, final states shown.
- A tab strip wraps; it never needs sideways scrolling to reveal an option.
- Run axe after scrolling the whole page.
- Never run `npm run build` while the user's `npm run dev` is running on :3000 (shared `.next`).
