---
name: premium-agency-design
description: Visual design rules for a premium, editorial agency website — layout composition, grids, typography scale, whitespace, surfaces, motion and how to avoid generic AI-landing-page aesthetics. Use when designing or restyling any page, section or component of the Dev2Scale site.
---

# Premium Agency Design

## When to use
Creating a new section, restyling an existing one, reviewing a page that "looks templated",
or choosing between layout options.

## Principles
1. **Composition over decoration.** Hierarchy comes from scale, alignment, and space — not
   from gradients, glows or shadows.
2. **Editorial asymmetry.** Default to 12-column grids with uneven splits (5/7, 4/8, 7/5).
   Headings left-aligned. Centre alignment is reserved for short closing statements.
3. **One idea per section.** Each section answers one visitor question. If it needs two
   headings, it is two sections.
4. **Vary the rhythm.** Never place two sections with the same layout pattern back-to-back.
   Alternate: statement → list with rules → split media → full-bleed dark band → grid.
5. **Few cards.** Prefer hairline rules (`border-t`), numbered rows, and open layouts. Use a
   bordered card only when the content is a discrete, comparable object (a package, a demo).

## Art direction (read first)
The concept is **"one enquiry, followed end to end"**: a customer finds the business, gets
an answer, becomes a booking or a sale, and the result feeds the next campaign. Every major
visual should show a step in that story. Full rationale: `DEV2SCALE_DESIGN_DIRECTION.md`.

**The homepage is one story, not a stack of sections** (`DEV2SCALE_STORYBOARD.md`):
Understand (point-of-view hero) → Recognise (the gaps, in the visitor's words) → Envision
(the same journey, connected) → Trust (what we make, demos, real work, how we work, prices)
→ Act (pick your gap, start the conversation). Before adding a section, name the visitor's
mindset at that point and the chapter it belongs to; if it has no story job, it doesn't go
on the homepage. BUILD → AUTOMATE → GROW is the underlying philosophy — never let one
capability (or the three pillars as a menu) lead the page. Avoid the default
eyebrow + heading + paragraph + three cards + CTA unit.

1. **Type is the composition.** Heroes and chapter openers are set at poster scale
   (`text-display-2xl` / `-xl`) with few words. Headings are **two-tone**: the main clause in
   ink (or white), the second clause in `text-ink-muted` (dark: `text-white/45`) — same font.
2. **Serif is an event, not a habit.** Instrument Serif italic appears only in closing moments
   (final CTA, 404). Never in section headings, quotes or list items.
3. **Show the artefact.** Each discipline has a realistic, labelled product visual using a
   fictional business (Lakeside Dental, Studio Arc) — never skeleton bars, never real-looking
   metrics. Visuals live in `src/components/visuals/`.
4. **Dark and light chapters.** Night surfaces carry the automation story (home hero, the
   Automate chapter, demos, automation/AI heroes, closing CTA). Light surfaces carry build and
   grow. Never two night sections back-to-back.
5. **Signal motif.** Short 3px bars (accent = Build, signal = Automate, ink = Grow) mark
   eyebrows, chapters and progress. Cyan `signal-bright` lights the running step on dark.
6. **Motion that explains.** Loops are allowed only when they narrate a sequence (Enquiry
   Journey, workflow run); they show progress, pause on hover/focus and stop under
   `prefers-reduced-motion` (render the completed state).
7. **Visible honesty is part of the look.** Captions such as "Illustration · fictional
   business", evidence chips and caveats sit beside the thing they qualify, in the design —
   not hidden in footnotes.

## System (use the tokens; do not invent values)
- Container: `Container`, max 77.5rem, padding 20/32/40px.
- Section spacing: `Section` (`py-section`); `spacing="tight"` for follow-on blocks.
- Section header: `SectionHeading` — marker bar + mono eyebrow, two-tone display title,
  optional description in the right column at `lg`. Indices are optional; don't number
  homepage sections.
- Type scale: `text-display-2xl` (home hero), `text-display-xl` (chapters, closing CTA),
  `text-display-lg` (page heroes, case-study client), `text-display-md` (section titles),
  `text-xl/2xl` for item titles. Body 16–18px, max ~68ch.
- Radii: `rounded-xl` cards, `rounded-2xl` product visuals, `rounded-full` buttons/pills.
- Borders: hairlines. Shadows: `shadow-soft` only on floating product visuals.
- `PageHero` takes `tone="canvas|paper|night"` and `wideAside` for large visuals; the
  Navbar's `DARK_HERO_ROUTES` must list every route whose hero is night.

## Reading scale (use the classes, not ad-hoc sizes)
Defined in `src/app/globals.css`:
- `text-lead` — intros under headings and hero copy (17–20px fluid).
- `text-body` — paragraphs (16px).
- `text-support` — secondary lines in lists and cards (15px).
- `title-item` — every card/list-item title (19–22px, display font, 600).
- `text-sm` only for metadata, notes and footers. Never 13px body copy (mock UI inside
  product visuals excepted).
- Mono `.label` only for eyebrows, indices, demo/evidence tags and illustration captions.

## Composition inventory (pick, don't repeat)
| Pattern | Where it is used | Component |
| --- | --- | --- |
| Poster hero + interactive console overlapping the next section | Home hero | `home/Hero`, `visuals/EnquiryJourney` |
| Editorial statement with footnotes | Under home hero | `home/Credibility` |
| Sticky statement + quote-led list | Home problems, Solutions | `home/Problems` |
| Full-width chapters (giant numeral, verb, product visual, service rows) | BUILD / AUTOMATE / GROW on home | `home/Chapters` |
| Product-visual hero (half width) | Service pages | `PageHero` + `services/ServiceHeroVisual` |
| Triptych joined by arrows | About, services overview | `PillarsTriptych` |
| Annotated wireframe / pipeline / index / phases | Service scope sections | `ServiceScope` |
| Track with numerals / vertical timeline | Process summary / Process page | `ProcessSteps` |
| Price sheet (1px-gap grid) | Home pricing, Pricing page | `PricingOverview` |
| Poster case study (client + figure as type, evidence beside it) | Home work, Work page | `ui/ProjectShowcase` |
| Dark demo stage | Demos | `InteractiveDemos` |
| Poster closing CTA (full-width headline, form below) | Every page end | `FinalCTA` |

## Background rhythm
Home: night hero → canvas → paper → canvas (Build) → night (Automate) → paper (Grow) → night
(demos) → canvas → paper → canvas → paper → canvas → night (CTA). Inner pages alternate
canvas/paper automatically (the service template starts on canvas after a paper hero).

## Mobile composition
Reorder and resize, don't just stack: hero notes hidden, console below the copy, chapter
visuals below the text, secondary floating cards dropped (store card on `WebsiteMock`),
workflow nodes in a single column, creative crops shortened.

## Motion
- Default is **still**. An entrance (fade + 16–24px rise, 0.5–0.7s, `ease-clean`, once,
  stagger 60–90ms) is opt-in via `enter` and reserved for sequences whose order is the
  content. Never animate headings, paragraphs or card grids by default. One motion verb per
  section, never the same verb twice in a row (motion-system skill → Vocabulary).
- Micro: arrow nudge / rotate on hover, underline grow on links, 150–200ms.
- Narrative loops only (see principle 6). No parallax scroll-jacking, no cursor followers,
  no decorative carousels.

## Anti-patterns (reject in review)
Purple/indigo gradients · blurred colour blobs · robot/brain illustrations · glass cards on
glass · every section a centred badge+h2+3 cards · emoji bullets · skeleton-bar "UI" · fake
dashboards with invented numbers · logo walls of tools as "partners" · serif italic accents in
section headings · "(01) LABEL ——" eyebrows · more than two font weights in a block.

## Quality evaluation (before calling a page done)
- [ ] Concept: does each major section show a step of the enquiry story, not just describe it?
- [ ] Squint test: one dominant element per viewport, and it isn't a paragraph.
- [ ] Contrast of surfaces: is there at least one tonal shift per two scrolls?
- [ ] No two adjacent sections share a layout pattern or tone.
- [ ] Product visuals look like real interfaces at 100% zoom (real labels, no lorem bars).
- [ ] Mobile layout is composed, not just stacked; no clipped visuals at 375px.
- [ ] Text measure ≤ 70ch; headings balance.
- [ ] Contrast ≥ 4.5:1 body, ≥ 3:1 large text / UI.
- [ ] Every illustration, demo and figure carries its label, evidence level or caveat.
- [ ] Screenshots inspected at 390 / 768 / 1440 — not just a passing build.
