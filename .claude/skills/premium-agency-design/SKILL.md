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
**One obsidian theme, lit by the logo; no light sections.** Ember is what leaks or needs attention; electric blue
is what we engineer and what it returns. Tokens, geometry and the homepage's seven sections are in
`CLAUDE.md` → Design system. Avoid the default eyebrow + heading + paragraph + three cards + CTA unit.

1. **Type is the composition.** Heroes and chapter openers are set at poster scale
   (`text-display-2xl` / `-xl`) with few words. Headings are **two-tone**: the main clause in
   ink (or white), the second clause in `text-ink-muted` (dark: `text-white/65`) — same font.
2. **Sharp geometry.** 2–6px radii, 1px hairlines, a faint grid. Pills are for primary buttons only.
3. **Show the artefact.** Each discipline has a realistic, labelled product visual using a
   fictional business (Lakeside Dental, Studio Arc) — never skeleton bars, never real-looking
   metrics. Visuals live in `src/components/visuals/`.
4. **Dark and light chapters.** Heroes, systems, demos and contact are dark; work, process and detail
   are light. Two dark sections may meet only when their tones differ (`void` and `night`).
5. **Signal motif.** Short 3px bars (blue = Build, lighter blue = Automate, ember = Grow) mark
   eyebrows, chapters and progress.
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
- Radii: the scale is remapped to 2–6px. `rounded-full` for primary buttons and dots only.
- Borders: hairlines. Shadows: `shadow-soft` only on floating product visuals.
- `PageHero` is night by default; `wideAside` for large visuals.

## Reading scale (use the classes, not ad-hoc sizes)
Defined in `src/app/globals.css`:
- `text-lead` — intros under headings and hero copy (17–20px fluid).
- `text-body` — paragraphs (16px).
- `text-support` — secondary lines in lists and cards (15px).
- `title-item` — every card/list-item title (19–22px, display font, 600).
- `text-sm` only for metadata, notes and footers. Never 13px body copy (mock UI inside
  product visuals excepted).
- Mono `.label` only for eyebrows, indices, demo/evidence tags and illustration captions.

## Cards: one frame, never a card inside a card
- One hairline frame (`FRAME` in `ui/DeviceFrame`, 0–4px radius). Media runs edge to edge inside it.
  No mats, bezels, inner shadows or overlapping floating cards.
- Split regions with hairlines (`border-line`, `divide-line`), not with nested boxes or tinted panels.
- Conversations use `ui/TranscriptLine`, not bubbles. Demos use `DemoFrame` + `DemoPane`.
- Surface follows the section: `#0D1426` cards on dark, white cards on light. No beige or cream mock UI.
- Desktop + phone captures share one frame (`ScreenPair`); tall captures sit in a row (`ShotRow`).

## Composition inventory (pick, don't repeat)
| Pattern | Where it is used | Component |
| --- | --- | --- |
| Poster type over the glass mark | Home hero | `home/Hero`, `home/HeroStage` |
| Open list: struck-out problem, one line, large fix (no boxes) | Home | `home/BeforeAfter` |
| Tangled wires → framed mark → one branching line (no boxes; phones get their own vertical route) | Home | `home/SystemFlow` |
| Scroll-turned arc of numbered cards | Home process | `home/ArcDial` |
| Split contact card | Home close | `home/ContactFinale` |
| Product-visual hero (half width) | Service pages | `PageHero` + `services/ServiceHeroVisual` |
| Triptych joined by arrows | About, services overview | `home/Pillars` |
| Annotated wireframe / pipeline / index / phases | Service scope sections | `ServiceScope` |
| Track with numerals / vertical timeline | Process summary / Process page | `ProcessSteps` |
| Case-study monograph (sticky spec sidebar + chapters) | /work/* | `work/CaseStudy` |
| Filterable two-column cards | /work | `work/WorkGrid` |
| System diagram | Home, services, work, prototype | `story/SystemDiagramSlot` |
| Dark demo stage | Demos | `InteractiveDemos` |
| Closing CTA band | Inner pages | `FinalCTA` |

## Background rhythm
Home: void hero → night → void → light work → night demo → light process → void contact. Inner pages
open on a night hero, then alternate canvas and paper automatically.

## Mobile composition
Reorder and resize, don't just stack: hero notes hidden, console below the copy, chapter
visuals below the text, secondary floating cards dropped (store card on `WebsiteMock`),
workflow nodes in a single column, creative crops shortened.

## Motion
See the motion-system skill. Hover feedback 150–200ms; no entrances, cursor followers or carousels.

## Anti-patterns (reject in review)
Purple gradients · beige or cyan surfaces · robot/brain illustrations · glass cards on
glass · every section a centred badge+h2+3 cards · emoji bullets · skeleton-bar "UI" · fake
dashboards with invented numbers · logo walls of tools as "partners" · "(01) LABEL ——" eyebrows · more than two font weights in a block.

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
