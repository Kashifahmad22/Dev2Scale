# Dev2Scale — design system

The working reference for anyone changing the site. Tokens live in `tailwind.config.ts`
(mirrored in `src/app/globals.css`). Rationale and audit: `DEV2SCALE_UI_UX_AUDIT.md`.
Detailed rules per discipline live in the skills (`.claude/skills/*`). This page is the map.

---

## 1. Foundations

**Colour.** Use tokens only; raw hex is allowed only inside mock UI in illustrations.

| Token | Value | Role |
| --- | --- | --- |
| `canvas` / `paper` / `card` | `#FAF8F4` / `#F3F0E9` / `#FFFFFF` | light surfaces; sections alternate canvas ↔ paper |
| `night` (`night-soft`) | `#070B1F` (`#10172F`) | dark bands, footer |
| `ink` / `ink-soft` / `ink-muted` | `#0B1533` / `#434C69` / `#5F6782` | text; `ink-muted` is the lightest text allowed on light surfaces |
| `accent` | `#0B5FE8` | primary actions, **Build** |
| `signal` | `#08788C` | **Automate**, "connected" states |
| `ember` / `ember-bright` | `#B8480A` / `#FF8A2A` | **Grow**; only `ember` is text-safe on light |
| `brand-amber/orange/sky/blue` | logo stops | logo mark, gradients, thin accents. **Never text.** |
| `danger` | — | open gaps (Recognise) |

**On dark:**
- `text-white/55` is the minimum for small text.
- `text-white/45` is allowed only for the muted second clause of display headings.

**Type:**
- `font-display`: Bricolage Grotesque, for headings.
- `font-sans`: Inter, for body.
- `font-mono`: JetBrains Mono, for labels and indices.
- `font-brand`: Montserrat 700, for the wordmark only.
- `font-serif`: Instrument Serif italic, for closing moments only.

Scales:
- **Display:** `text-display-2xl`, `-xl`, `-lg`, `-md`, `-sm`.
- **Reading:** `text-lead`, `text-body`, `text-support`, `title-item`.

Headings are two-tone: the second clause is in `text-ink-muted`.

**Fluid sizing.** Display tokens are `clamp()`-based. One-off fluid values use
`clamp(min, base + vw, max)`, for example the Recognise quotes:
`clamp(1.375rem, 1.1rem + 1.1vw, 2rem)`.

**Radii and depth:**
- `rounded-xl` for cards.
- `rounded-full` for buttons and pills.
- Chapters meet with `rounded-t-[3rem]` overlaps.
- `shadow-soft` only on floating elements.

## 2. Layout primitives

| Primitive | Use |
| --- | --- |
| `Container` | max 77.5rem; 20 / 32 / 40px padding |
| `Section` | `tone="canvas|paper|card|night"`, `py-section` (or `tight`) |
| `SectionHeading` | marker bar + eyebrow, two-tone title, description in the right column at `lg` |
| `PageHero` | inner-page hero; `tone`, `aside`, `wideAside`; routes with a night hero go in `DARK_HERO_ROUTES` |
| 12-column editorial grid | uneven splits (2/6/4, 5/7, 4/8); hairline rows (`border-t border-line`) before cards |

**Rhythm rule:** no two adjacent sections share a tone *and* a layout pattern. The homepage
sequence is below.

## 3. Motion vocabulary

Six verbs. Each section uses at most one. No two consecutive sections share an **ambient**
verb (Flow, Play, Scrub, Enter), meaning motion the visitor didn't ask for. Switch and Respond move only
when the visitor acts, so they may sit next to each other (FAQ → Final CTA). Everything not
listed here is **still**.

| Verb | Meaning | Implementation |
| --- | --- | --- |
| **Flow** | a process running (continuous loop) | `JourneyLine mode="flow"`, narrated illustrations; stops under reduced motion |
| **Play** | a short narrated sequence, once, while in view | `ConversionMachine`: per-step progress bars, whole-journey rail, sliding `layoutId` highlight; pauses on mouse hover, on pick and on the pause button; Replay at the end |
| **Scrub** | scroll drives a sequence (pinned) | **not on the homepage**: page length is a cost on a landing page. Inner pages only, and only when Play or Switch can't tell it |
| **Switch** | state changes on user action | tabs, stage buttons, accordion, GapPicker |
| **Enter** | one opt-in entrance where order is the content | `<RevealGroup enter>` (stagger 60–90ms, 0.5–0.7s, `EASE_CLEAN`, once) |
| **Respond** | hover/focus feedback | 150–300ms; button glow, arrow nudge, Spotlight inside a card |

`Reveal`, `RevealGroup` and `RevealItem` **render static by default**; pass `enter` to opt in.
Hero h1s never start at `opacity: 0`. The home hero uses a clip-mask line rise, and inner-page
hero text is static (only the illustration aside may fade in, `motion-safe:`).

Under reduced motion:
- every loop stops;
- players don't autoplay (the button steps forward);
- `enter` renders static;
- `motion-safe:` CSS animations don't run.

### Homepage map (Understand → Recognise → Envision → Trust → Act)

| # | Section | Tone | Verb | Idea |
| --- | --- | --- | --- | --- |
| 1 | Hero | night | **Flow** | customers leak out of the journey |
| 2 | Gaps — Recognise | canvas | **Respond** | six gaps as quote cards (grid on desktop, swipe row on phones); the journey line inspects whichever gap is hovered or swiped to |
| 3 | ConversionMachine — Envision | night | **Play** | one enquiry through five stations, the same line closing as it plays |
| 4 | Chapters | canvas | **Switch** | what we build, per pillar |
| 5 | Proof — Trust | paper | *still* | two real projects, labelled |
| 6 | Demos | night | **Switch** | try the systems |
| 7 | Credibility | canvas | *still* | things a visitor can check |
| 8 | Process | paper | **Enter** | five steps, in order |
| 9 | Pricing | canvas | **Respond** | prices on the page |
| 10 | About | paper | *still* | who builds it |
| 11 | FAQ | canvas | **Switch** | objections answered |
| 12 | Final CTA — Act | night | **Switch** | pick your gap, book |

Recognise and Envision now contrast by design. Recognise is observational and still: the
visitor reads and recognises their own business. Envision is progressive: the same line, now
closing.

## 4. Responsive

Test at 320, 375, 390, 430, 768, 1024, 1280, 1440, 1600 and 1920px.

- Mobile-first; compose rather than stack (reorder, resize, drop secondary floating cards).
- Prefer `clamp()` for type, `minmax(0, 1fr)` for grid tracks, `aspect-ratio` for media, and
  `svh` for full-height stages. Use container queries only where a component lives in
  containers of very different widths; none currently need them.
- Flex children that truncate need `min-w-0`. Grid items holding long unbreakable content need
  `min-w-0`.
- Never fix overflow with `overflow-x: hidden` on `html`/`body`.
- Pinned scenes are `lg`+ only.
- StoryRail is `xl`+, with inline labels from 1600px.
- Touch targets are at least 44px. Focus is visible (2px accent outline) everywhere.

## 5. Components (check before creating)

| Need | Use |
| --- | --- |
| Buttons / links | `ui/Button` (`primary`, `secondary`, `inverse`), `TextLink` |
| Device mockups | `ui/DeviceFrame` (`BrowserFrame`, `PhoneFrame`, `EvidenceShot`, `StatusTag`) |
| Pricing | `ui/PricingCard`, `sections/PricingOverview` |
| Journey motif | `visuals/JourneyLine` (`flow` / `inspect` / `connect`), `sections/work/JourneyStrip` |
| Q&A | `ui/Accordion`, `sections/FAQSection` |
| Illustrations | `visuals/*`, always captioned "Illustration · …" in `text-ink-muted` (dark: `text-white/55`) |

## 6. Honesty in the interface

- Every illustrative visual is labelled.
- Counters animate real, sourced figures only.
- Demos are labelled as demonstrations.
- Prices come only from `agency.ts`.
- Results are labelled by source. See `case-study-integrity`.
