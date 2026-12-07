---
name: motion-system
description: Motion and interaction rules for the Dev2Scale site — the conversion-machine motion language, the in-house motion kit (scroll progress, text reveal, marquee, spotlight, parallax, count-up, pinned scroll scenes), performance and reduced-motion rules, and hydration safety. Use when adding or changing any animation, scroll effect, hover effect or interactive visual.
---

# Motion system

## Why motion exists here
The site is a **conversion machine**: traffic in, customers out. Motion shows that machine
*working* — a lead moving, a station lighting up, a reply arriving. If an animation does not show
progress, cause and effect, or state, it does not ship.

## Source of patterns
The kit recreates popular patterns from React Bits, Magic UI and Aceternity UI (copy-paste
libraries built on Motion + Tailwind) **in-house**, on the existing `framer-motion` dependency.
Do not add animation packages (GSAP, Lottie, three.js) without a documented reason in
`CLAUDE.md`.

## Kit — `src/components/motion/` (use these before writing new motion)
| Component | Pattern | Used on |
| --- | --- | --- |
| `ScrollProgress` | sprung reading bar, top of viewport | every page (layout) |
| `TextReveal` | words brighten as the heading scrolls through | connected-journey heading |
| `Marquee` | CSS infinite ticker, pauses on hover | available; removed from home (no story job) |
| `Spotlight` | radial highlight follows the pointer inside a card | price sheet |
| `Parallax` | ≤ 80px drift on decorative elements only | available |
| `CountUp` | rolls a **real, sourced** figure up once in view | `ProjectShowcase` (₹2L+) |
| `StoryRail` | chapter index (xl+): logo-gradient progress track, adapts to the light/dark section behind it, labels inline ≥1600px else on hover/focus | home |
| `visuals/JourneyLine` | **the homepage motif** — `flow` (customers leak at gaps), `inspect` (one gap highlighted), `connect` (gaps close; `closed={0}` = a still map of all six open gaps) | hero (flow), `home/Gaps` (still map), `home/ConversionMachine` (connect) |
| `home/ConversionMachine` | **the only pinned scroll scene**: progress → active station | home |
| `ui/Reveal` (`Reveal`, `RevealGroup`/`RevealItem`) | **static by default**; `enter` opts in to one fade-rise (group: stagger) | home process track only |
| `visuals/EnquiryJourney`, `visuals/WorkflowCanvas` | narrated loops with visible progress | solutions, expertise switcher, automation hero |
| Hero headline | masked line rise (`motion-safe:animate-rise-in`) | home hero |

## Choreography: one motif that changes meaning
Story motion beats decoration. The homepage carries **one visual** (the customer journey
line) through three states instead of introducing a new effect per section: shown leaking
(hero) → laid out still, every gap visible (Recognise) → closed one by one (Envision). When adding a
chapter, first ask whether the existing motif can carry it. Chapters meet with a shallow
rounded-top overlap (`-mt-10 rounded-t-[3rem]`), not a new transition effect.

## Vocabulary: five verbs, one per section
| Verb | Means | Where |
| --- | --- | --- |
| **Flow** | a continuous loop that shows a process running | hero journey line, narrated illustrations |
| **Scrub** | scroll position drives a sequence (pinned) | `ConversionMachine` only |
| **Switch** | user-driven state change (tabs, stages, accordion) | Chapters, demos, FAQ, GapPicker |
| **Enter** | one opt-in entrance, where order is the content | home process track |
| **Respond** | hover/focus feedback, 150–300ms | buttons, links, Spotlight cards |

Everything else is **still**: section headings, paragraphs, cards, proof, pricing, credibility.
Never give two consecutive sections the same ambient verb (Flow, Scrub, Enter: motion the
visitor didn't trigger; Switch/Respond may repeat), never use `Enter` as a default, and never
animate a heading just because it is a heading. A quiet section is a design decision, not a gap.

## Rules
1. **Transform and opacity only.** No animating `filter`, `box-shadow`, `height`, `top/left`
   on scroll. (The machine token uses `left` on one small element — keep it that way, not on
   layout boxes.)
2. **LCP:** the hero `h1` — and the hero intro paragraph, which is the LCP element on mobile — is never hidden behind `opacity: 0`. The h1 entrance uses a clip mask + translate; the intro renders static.
3. **Hydration safety:** whenever reduced motion changes *what renders*, use
   `useSafeReducedMotion()` from `src/lib/useSafeReducedMotion.ts`, never Framer's
   `useReducedMotion()` directly — the server cannot know the preference, and a mismatch makes
   React re-render the whole page on the client.
4. **Reduced motion:** every loop stops, pinned scenes become a static stacked layout, text reveals
   render fully visible, the marquee wraps, and the progress bar is removed. Pure-CSS effects use
   `motion-safe:` / `motion-reduce:`.
5. **One pinned scene per page, desktop-only** (`lg`+), stay short (≈50–70vh of scroll per step), show progress, and offer a "Skip" link to the next chapter; the machine's stages are buttons that jump to their step. Mobile gets an in-view stacked version. Hidden
   links inside a pinned list get `tabIndex={-1}` so keyboard users only reach the visible one.
6. **No invented numbers in motion.** Counters animate real figures only; illustrative UIs use
   statuses (Booked, Scale/Keep/Stop) instead of metrics, and carry an "Illustration" caption.
7. **Timing:** entrances 0.45–0.7s with `EASE_CLEAN`; micro-interactions 150–300ms; stagger
   60–150ms; springs only for scroll-linked values (`useSpring`, no bounce).
8. **Decorative stays decorative:** parallax and spotlights are `aria-hidden` and never move or
   hide content. No scroll-jacking, no cursor followers outside a contained card, no autoplaying
   sound or video.

## QA
- Check with `prefers-reduced-motion: reduce` emulated (no hydration warnings, static layouts).
- Screenshot the pinned scene at several scroll depths (1024 and 1440) and the stacked version at 390.
- Run axe after the page is fully scrolled: static content is checked for contrast, content
  stuck at `opacity: 0` is silently skipped — so an entrance can hide a real contrast failure.
- Never run `npm run build` while the user's `npm run dev` is running on :3000 (shared `.next`).
