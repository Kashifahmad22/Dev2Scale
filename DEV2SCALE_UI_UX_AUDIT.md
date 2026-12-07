# Dev2Scale — UI/UX audit (premium refinement pass)

Scope: all 18 routes, before any change in this pass. Method: code inventory of every
animation and section pattern, then contact sheets and scripted checks on an isolated
production build (`.next-qa` on :3100; the dev server on :3000 was not touched).

Related: `DEV2SCALE_DESIGN_SYSTEM.md` (the rules that came out of this audit) ·
`DEV2SCALE_UI_UX_CHANGELOG.md` (what changed).

---

## 1. Verdict

The identity, the narrative and the components were sound. The problem was **sameness of
motion**, not a lack of it:

- Almost everything faded and rose on scroll, so nothing stood out.
- The two homepage chapters meant to contrast (Recognise and Envision) used the same pinned
  mechanism, so they read as one long scroll-jacked block.

The fixes were therefore mostly removals plus a few targeted layout corrections. Nothing was
redesigned from scratch.

## 2. Animation inventory (before)

| Pattern | Where | Count | Assessment |
| --- | --- | --- | --- |
| `Reveal` / `RevealGroup` fade-and-rise on scroll | `SectionHeading` (every section heading), ServicePage (11), ServiceScope (8), ProcessSteps (4), Credibility (4), ProofChapter (4), ProjectShowcase, PricingOverview, FAQSection, FounderNote, Industries, ServicesIndex, ClientFeedback, Pillars, about, pricing, solutions and work pages | ≈70 uses in 20 files | **Default treatment for everything.** The brief explicitly rejects this. It also hid real contrast failures from axe, because content at `opacity: 0` is skipped (see §5). |
| CSS `animate-fade-up` on hero text | `PageHero` (text column including the h1), three case-study heroes, home hero eyebrow/CTAs | 8 | The h1 fade delays perceived LCP on 15 routes for no narrative gain. |
| Pinned scroll scene: sticky stage, step counter, `AnimatePresence` swap | `home/Gaps` (300vh), `home/ConversionMachine` (360vh) | 2, back to back | **The same mechanism twice in a row.** Recognise copied Envision's animation, which the brief names as the core problem. About 660vh of pinned scroll between the hero and the services. |
| `TextReveal` (words brighten with scroll) | ConversionMachine heading | 1 | Earns its place: the closing of the gaps is the story's turn. |
| Continuous loops | hero JourneyLine flow, `soft-pulse` (CallConsole, WorkflowCanvas), `animate-ping` (CallReplay), EnquiryJourney | 5 | Narrative: each shows a process running. Kept. All stop under reduced motion. |
| User-driven state | ArtefactSwitcher tabs, InteractiveDemos, Accordion, GapPicker, machine stage buttons | 5 | Correct: motion follows an action. Kept. |
| Hover/focus | Button glow and arrow nudge, Spotlight (pricing), link underlines | — | Restrained. Kept. |

## 3. Homepage rhythm (before)

| # | Section | Tone | Motion | Problem |
| --- | --- | --- | --- | --- |
| 1 | Hero | night | flow loop, line rise | — |
| 2 | Gaps (Recognise) | canvas | **pinned scrub** | Same mechanism as #3, so the "observational" chapter feels like a machine |
| 3 | ConversionMachine (Envision) | night | **pinned scrub** + TextReveal | Loses its impact because #2 already did it |
| 4 | Chapters | canvas | tabs + heading fade | — |
| 5 | Proof | **canvas** | fades | Two canvas sections in a row, so the boundary between "what we do" and "what we've done" blurs |
| 6 | Demos | night | interactive + fades | — |
| 7 | Credibility | canvas | fades | **Top padding of `10rem + 5.5rem` (about 248px)**, left over from a removed hero overlap, which leaves a dead gap after the demos band |
| 8 | Process | paper | stagger + heading fade | Stagger indistinguishable from every other section |
| 9 | Pricing | canvas | fades + Spotlight | — |
| 10 | About | paper | fades | — |
| 11 | FAQ | canvas | accordion + fades | — |
| 12 | Final CTA | night | GapPicker | — |

Net effect: every section entered the same way, and the one dramatic device appeared twice
in a row.

## 4. Cross-route consistency

- **Shared and consistent:** `PageHero` (light and night tones, breadcrumbs), `Section` tones and
  spacing (`py-section`), `SectionHeading` (marker bar, eyebrow, two-tone title), Container width,
  CTA hierarchy, footer.
- **Inconsistent:**
  - Case-study heroes faded their text columns independently of `PageHero`.
  - Illustration captions used `text-ink-muted/80`, an off-token opacity that fails contrast at 11px.
  - Two sets of ghost numerals at `text-ink/15` (ProcessSteps track, ServicePage steps) sat at a
    1.36:1 contrast ratio.
- **Variety that is intentional, and was kept:**
  - Services use split hero visuals.
  - Work pages use device frames.
  - Legal pages use `LegalShell`.

  Pages share a system without being identical.

## 5. Accessibility findings surfaced by this audit

Once entrances became opt-in, axe could see content it had been skipping:

| Finding | Ratio | Routes | Status |
| --- | --- | --- | --- |
| Ghost step numerals `text-ink/15` | 1.36:1 | 5 service routes (and home, hidden behind the entrance) | Fixed: `text-ink-muted`, `aria-hidden` (the `<ol>` carries the order) |
| "Illustration · …" captions `text-ink-muted/80` | 3.5:1 at 11px | services, about, process | Fixed: `text-ink-muted`, and `text-white/55` on dark |
| Dimmed "not yet run" log rows in illustrations (`opacity-25`) | 1.5–1.8:1 | `/solutions`, `/services/automation` | **Open, P3.** These sit inside `aria-hidden` illustrations whose `role="img"` label carries the full meaning, and the dimming *is* the state. Unchanged from the previous audit. |

## 6. Responsive findings (new widths)

The previous sweep stopped at 375px. Testing at 320 / 430 / 1280 / 1600 as well found two
real overflows at **320px**, on `/` (49px) and `/work` (37px):

- `BrowserFrame` URL bar: `truncate` on a flex child without `min-w-0`, so the URL never
  truncated and forced the frame to 347px.
- `JourneyStrip`: seven label columns as grid items at the default `min-width: auto`, inside an
  implicit single-column grid, which widened the column.

Both were fixed at the component, not by hiding overflow on the page.

No other issues appeared at 375–1920. The StoryRail switches to inline labels at 1600px as designed.

## 7. Conversion clarity

Unchanged and sound:

- One primary CTA per viewport ("Book a free consultation").
- Secondary CTAs are text links.
- Prices come from `agency.ts`.
- Proof is labelled (client-reported, prototype, illustration).
- The contact form is honestly disabled until its environment variables are set.

This pass did not touch copy, claims or prices. The open content caveats are recorded in
`DEV2SCALE_FINAL_RELEASE_AUDIT.md`:

- the spend discrepancy;
- the AI-call-agent wording;
- client permissions.
