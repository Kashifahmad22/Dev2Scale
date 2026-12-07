# Dev2Scale — Visual Refinement Report

Date: 7 December 2026. This pass follows [DEV2SCALE_VISUAL_AUDIT.md](DEV2SCALE_VISUAL_AUDIT.md),
which records every problem found before any change was made.

**Method:**
- The production build was served locally.
- Every route was captured in headless Chrome at 1440 px (desktop), 390 px
  (mobile) and 768 px (tablet).
- I reviewed the screenshots myself, then fixed, rebuilt and recaptured. This
  happened in four rounds.
- Rounds 2–4 found and fixed problems that the first implementation
  introduced or left. These are listed in section 3.

## 1. Problems discovered

The full audit is in `DEV2SCALE_VISUAL_AUDIT.md`. In summary, the site read as
separately built sections rather than one art-directed piece:

- **One header pattern everywhere.** Every section opened with the same
  layout: index, title on the left, description floating at the bottom right.
- **Repeated layouts.** The homepage used the same hairline-row list four
  times (Problems, Services, Pricing, FAQ).
- **Duplicated content.** The pillar cards listed the same services as the
  Services section directly below them.
- **Small body text.** Most body and card text was 13–14 px, so pages felt
  sparse and unfinished.
- **Too many mono labels.** Labels such as "What we do", "What changes",
  "Often starts with", "You get" and "Fixed by" cluttered the pages.
- **Boxed grids and chips.** Industries showed 18 chips; deliverables sat in a
  boxed grid. Both looked like a template.
- **Five identical service pages.** Each had the same hero spec card and the
  same section order.
- **A weak hero visual.** It was a loose stack of cards that did not show the
  connected system, which is the differentiator.
- **An empty demo stage.** The first demo opened empty ("Press play…").
- **Background tones out of sequence.** Two same-tone sections sat
  back-to-back, and dark bands touched each other on About.
- **A very long mobile homepage.** It was about 22,900 px tall, mostly from the
  pillar cards.

## 2. Changes implemented

### Design system
- **Reading scale** in `globals.css`: `text-lead`, `text-body`, `text-support`,
  `title-item`. Body copy is now 15–16 px, intros 17–20 px, and item titles
  19–22 px in the display face.
- **`SectionHeading`:** the split description aligns to the top of the title,
  in a narrower right column. Sections now deliberately mix split, stacked and
  sticky-statement headers.
- **`Button`:** no glow shadow at rest; a subtle shadow on hover and a 1 px
  press state. Hover motion is the same across all buttons.
- **`PageHero`:** new `facts` row (price and basis on service pages). The aside
  is vertically centred; the intro uses `text-lead`.
- **Mono labels** are reduced to eyebrows, indices, demo and evidence tags,
  and illustration captions.
- **Tone rhythm:** canvas and paper alternate; night is used only for demos and
  the final CTA. The service-page template now computes tones automatically.

### Homepage
| Section | Change |
| --- | --- |
| Hero | The intro is now the core message. The illustration is rebuilt as one connected rail: three aligned stages (Build → Automate → Grow), a filling signal line and numbered nodes, labelled "Illustration". On desktop the hero fills the first screen |
| Credibility | Compact proof strip: four statements in one bordered band (2×2 on mobile); tools line underneath |
| Problems | Sticky statement on the left; quote-led problems in two columns on the right; a pillar key replaces the per-row "Fixed by" tags |
| Build → Automate → Grow | One triptych joined by arrows: two-line verbs, value, outcomes and service links. Service lists removed (Services follows) |
| Services | Kept as the page's single index list. On mobile the rows are rebuilt with an inline arrow and pillar tag |
| Demos | The receptionist demo opens mid-call (first exchange visible) instead of on an empty stage |
| Work | The case-study panel shows the client name large, to balance the metric |
| Industries | Open three-column list: no boxes and no chips; "Often starts with" is plain text |
| Process | Track with large numerals; on mobile the numeral sits beside the title |
| Pricing | Price sheet: four columns with large figures (two columns until 1280 px, so prices never wrap) |
| About, FAQ | Background tones corrected (canvas, then paper) |

### Service pages (each now distinct)
| Page | Hero illustration | Scope layout | Order |
| --- | --- | --- | --- |
| Websites | Browser page with Call / WhatsApp / Enquire, plus a phone showing "Enquiry received" | Annotated page wireframe; its numbered markers match the list | problem → scope → packages |
| eCommerce | Product card plus an order moving from payment to shipping | Annotated store wireframe (grid, checkout with UPI, Card and COD) | problem → scope → packages |
| Automation | Workflow node graph: trigger → reply → record and alert → follow-up | Pipeline of numbered nodes (vertical rail on mobile) | problem → **demo** → scope |
| AI Systems | Call waveform, conversation and captured fields, then the hand-off | Large-type index | problem → **demo** → scope |
| Performance Marketing | Funnel tracked from ad to sale, with a scale / keep / stop read-out | "Plan & launch" (light) and "Run & improve" (dark) pair | problem → scope → proof and packages |

Shared changes across the service pages:
- The generic "pillar spec card" was removed; the price moved to the hero
  facts row.
- The approach steps use the numeral track.
- "Works well with" is now a compact link list instead of three cards.
- The packages block has its own anchor (`#packages`), so no id is duplicated.

### Inner pages
- **Work:** a full case-study composition replaces the card:
  - project header with a facts list (service, pillar, evidence);
  - large result band with "How to read this result" beside the figure;
  - three-part story: the goal, what we did, what was reported.

  Every statement comes from the existing record. The client-reported label
  and the attribution caveat sit next to the number.
- **About:**
  - "Three disciplines" now reuses the pillar triptych.
  - "What we don't do" changed from night to paper with large statements, so
    two dark bands no longer touch.
  - The hyphenated heading no longer breaks.
- **Process:** a vertical timeline with large numerals, title and summary,
  detail, and a highlighted "You get".
- **Pricing:** the hero aside now shows clickable starting prices instead of
  repeating the four fee types; tones corrected.
- **Solutions:** the problem grid moved to the reading scale. The mono links
  became "The fix: …" text links.
- **Services index:** inherits the triptych, on paper.

## 3. Issues found in later review rounds and fixed

| Round | Found in screenshots | Fix |
| --- | --- | --- |
| 2 | "Automate smarter." wrapped while the other pillar verbs did not | All verbs set on two deliberate lines |
| 2 | Price-sheet figures wrapped mid-number at 1440 px | `whitespace-nowrap`, plus two columns until `xl` |
| 2 | Pipeline cards had unequal heights | Flex column with `flex-1` cards |
| 2 | AI waveform bars rendered as blobs | Fixed-width 3 px bars |
| 2 | Duplicate `id="scope"` on non-demo service pages | Packages block uses `#packages` |
| 3 | Mobile proof strip was four tall stacked cards | 2×2 grid, tighter padding |
| 3 | Mobile service rows used a separate row for the tag and arrow | Inline arrow; tag beside the number |
| 3 | Mobile automation pipeline had a number row above each card | Vertical rail with numbers |
| 3 | About heading broke at "hands-/on" | Non-breaking hyphen |

## 4. Pages and components modified

- **New:**
  - `src/components/sections/services/ServiceHeroVisual.tsx`
  - `src/components/sections/services/ServiceScope.tsx`
  - `docs/visual-refinement/` (screenshots)
- **Rewritten:**
  - `home/HeroSystem.tsx`
  - `home/Credibility.tsx`
  - `home/Problems.tsx`
  - `home/Pillars.tsx` (now also exports `PillarsTriptych`)
  - `Industries.tsx`
  - `ProcessSteps.tsx` (`track` / `timeline`)
  - `PricingOverview.tsx`
  - `ServicesIndex.tsx`
  - `ServicePage.tsx` (per-service order, automatic tones, related links)
- **Edited:**
  - `globals.css`
  - `ui/Button.tsx`
  - `ui/SectionHeading.tsx`
  - `ui/CaseStudyFeature.tsx`
  - `layout/PageHero.tsx`
  - `demos/ReceptionistDemo.tsx`
  - `app/page.tsx`
  - `app/about`, `app/work`, `app/pricing`, `app/process`, `app/services`, `app/solutions`
  - `content/home.ts` (hero intro)
- **Docs:**
  - `.claude/skills/premium-agency-design/SKILL.md`: reading scale, composition
    inventory, background rhythm, mobile composition rules
  - `CLAUDE.md`: design-system summary

No routes were added or removed and no dependencies were added. The contact
form, demos, metadata and schema are unchanged in behaviour. First-load JS is
unchanged: home 152 kB, service pages 145 kB.

## 5. Before and after screenshots

All screenshots are in `docs/visual-refinement/before/` and
`docs/visual-refinement/after/`. Desktop captures are at half scale (1440 px
wide pages); mobile is 390 px at 0.75 scale.

| View | Before | After |
| --- | --- | --- |
| Home — hero and proof | `before/home-1440-00.png` | `after/home-1440-00.png` |
| Home — pillars and services | `before/home-1440-01.png` | `after/home-1440-01.png` |
| Home — demos and work | `before/home-1440-02.png` | `after/home-1440-02.png` |
| Home — industries, process, pricing | `before/home-1440-03.png` | `after/home-1440-03.png` |
| Websites | `before/services_websites-1440-00.png` | `after/services_websites-1440-00.png` |
| Automation | `before/services_automation-1440-00.png` | `after/services_automation-1440-00.png`, `-01.png` |
| Performance Marketing | `before/services_performance-marketing-1440-00.png` | `after/services_performance-marketing-1440-00.png` |
| eCommerce / AI Systems | (same template as Websites) | `after/services_ecommerce-1440-00.png`, `after/services_ai-systems-1440-00.png` |
| Work | `before/work-1440-00.png` | `after/work-1440-00.png` |
| About / Process / Pricing | `before/{about,process,pricing}-1440-00.png` | `after/{about,process,pricing}-1440-00.png` |
| Mobile home | `before/home-390-00.png`, `-02.png` | `after/home-390-00.png`, `-02.png` |
| Tablet home | — | `after/home-768-00.png` |

## 6. Responsive QA results

| Check | Result |
| --- | --- |
| `npm run typecheck` / `npm run lint` / `npm run build` | Pass / pass (no warnings) / pass |
| Overflow, console and h1 sweep: 16 paths × 375, 390, 768, 1024, 1440, 1920 | 96 / 96 pass: no horizontal overflow, no console errors, exactly one h1 on every real route; the unknown path returns the 404 page |
| Visual review at 1440 px | All 15 routes reviewed after the changes |
| Visual review at 390 px | Home, Websites, Automation, Work reviewed in each round |
| Visual review at 768 px | Home reviewed: hero stacks, 2×2 proof strip, problems in two columns |
| Mobile homepage height | About 22,900 px before; about 20,800 px after, with denser and more readable sections |
| Reduced motion | Hero rail shows its final state; the reveal and animation rules in `globals.css` are unchanged |

## 7. Remaining limitations

- **Real project imagery.** There are no genuine screenshots of client work,
  so the Work page uses a typographic case-study composition. Approved project
  images could go into the result band later.
- **One case study.** With only one project on record, the Work page can't
  show portfolio breadth. It is designed to repeat per project as clients
  approve more.
- **Founder.** With no name or photo, the founder section uses a statement
  instead of a portrait, and the same principles appear on the homepage and on
  About.
- **Illustrations are schematic by design.** Mock UI in the service heroes
  (for example ₹1,499 on a product card, or "Ad A / Ad B") is labelled as an
  illustration and is not a claim.
- **Mobile homepage length.** It is still long (about 20,800 px) because it
  carries ten sections. Shortening it further would mean removing content
  (for example the industries list or the full FAQ). That is an editorial
  decision for the business.
- **Tablet review was limited.** At 768 px only the homepage was reviewed by
  eye. Other pages passed the automated overflow check only.
