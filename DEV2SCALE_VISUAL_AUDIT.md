# Dev2Scale — Visual Audit

Date: 7 December 2026. Method: the production build was served locally and every
route was captured as a full page with headless Chrome. Desktop was captured at
1440 px (at 0.5 scale, to judge whole-page composition); mobile at 390 px;
tablet at 768 px. Each screenshot was reviewed by eye. Before-state captures
are listed in the refinement report.

**Overall verdict:** the site is technically sound and on-brand in colour and
type. However, it reads as a set of sections built one at a time, not as one
art-directed piece.

The causes are structural:
- the same header pattern opens every section;
- the same hairline-row list appears in four places on the homepage;
- five service pages share one template;
- body text is small;
- many tiny mono labels are scattered across the pages.

P1 = fix before launch · P2 = fix in this pass · P3 = polish.

## A. System-wide

| # | Where | What looks wrong | Why it hurts | Required change | P |
| --- | --- | --- | --- | --- | --- |
| A1 | Every section on every page | Each section opens with the same header: index and eyebrow, title on the left, description floating at the bottom right | Every section looks the same; nothing signals a change of subject. The floating right-hand paragraph often sits low, with dead space above it | Give `SectionHeading` deliberate variants (split, stacked, centred statement) and choose one per section for rhythm. Align the description to the top of the title, not the bottom | P1 |
| A2 | Whole site | Body and card text is mostly 13–14 px (`text-sm`). At 1440 px many paragraphs read like captions | Weak hierarchy. Pages look sparse and unfinished, and are harder to read | Set a reading scale: lead 18–20 px, body 16 px, supporting 14–15 px. Use `text-sm` only for metadata | P1 |
| A3 | Whole site | Too many mono uppercase labels: "What we do", "What changes", "Often starts with", "You get", "Fixed by", "Best for", "Included" | Visual noise. Labels compete with headings and everything looks like an annotation | Keep mono labels for eyebrows, indices and demo or evidence tags. Remove most of the rest, or turn them into plain text | P1 |
| A4 | Homepage | Background tones alternate at random: process and pricing are both canvas (joined by a divider); about is paper and FAQ is canvas | Sections blur together in one place and break apart oddly in another | Set a fixed tone sequence: canvas and paper alternate, with night used twice (demos, final CTA) | P2 |
| A5 | Several sections | Too many boxed grids: 6-cell deliverables, 6-cell industries with chips, pillar cards, related-service cards | Looks like a template. It goes against the brand rule of rules over boxes | Use open layouts with hairline rules. Keep borders only for discrete objects (packages, demos, form) | P1 |
| A6 | Type | Display headings do not set a maximum width, so they break unevenly ("hands-/on, accountable") | Looks unintentional | Use `text-balance` plus a max-width on titles; avoid hyphenation | P2 |
| A7 | Buttons | Primary buttons carry a coloured glow shadow; secondary buttons are flat. Mixed sizes (sm in CTA panels, md elsewhere) | Inconsistent | One shadow treatment (none at rest, subtle on hover), two sizes used consistently | P3 |

## B. Homepage

| # | Section | What looks wrong | Why it hurts | Required change | P |
| --- | --- | --- | --- | --- | --- |
| B1 | Hero | The illustration is a loose stack of three cards in the top right and does not reach the headline's baseline. The "Illustration" label floats in empty space. The connections between Build, Automate and Grow are not shown, although they are the point | The visual does not explain the differentiator (one connected system); it reads as generic UI decoration | Recompose as a connected system: three stages joined by one signal path, aligned to the headline block, with a clear left-to-right or top-to-bottom flow | P1 |
| B2 | Hero | The core line ("We build digital experiences, automate business operations, and help businesses grow") is paraphrased | The core message is diluted | Use the core message as the lead | P2 |
| B3 | Credibility | Four tiny columns plus a tools row, with the label in a narrow left gutter. Small text | Looks like filler between the hero and the story | Recompose as a compact proof strip: four statements in one bordered band. Move the tools line into it | P2 |
| B4 | Problems | Six full-width rows with four columns each (number, title, quote, effect plus a "Fixed by" tag). Dense; the serif quote is repeated six times | Same row pattern as Services, Pricing and FAQ; heavy reading load | Use a split layout: sticky heading on the left, problems on the right as quote-led items, with no mono tags | P1 |
| B5 | Pillars | Three stacked bordered cards, each with three internal columns and two lists in 13 px text. Repeats the Services list directly below it. About 2,600 px tall on mobile | The most important idea on the site (Build → Automate → Grow) is buried in small print and repeated | Make it one typographic triptych joined by the arrow flow: verb, value and three outcomes per pillar. No service list (Services follows) | P1 |
| B6 | Services | Index rows are fine but follow the same hairline-row pattern as Problems | Repetition | Keep it as the one row-list on the page; give rows a hover state and a pillar marker | P3 |
| B7 | Demos | The first demo opens on an empty white stage ("Press play…") | Looks unfinished at first sight | Show the opening state already filled in (first exchange visible), with play continuing the script | P1 |
| B8 | Work | The dark metric panel is mostly empty in the top half | Unbalanced | Set the client name large at the top, the metric at the bottom, and an evidence note | P3 |
| B9 | Industries | A grid of six boxes with chips (18 pills) | Card and chip clutter, the most "template" part of the page | Open two-column list: name, need, and "Often starts with" as plain text | P1 |
| B10 | Pricing | Another hairline-row table | Fourth row-list on the page | Price-sheet panel: four columns with large figures | P2 |
| B11 | Final CTA and footer | Two night blocks stacked; the hairline between them is weak | The CTA and footer merge | Keep, but give the footer a clearer separation (different night shade) | P3 |

## C. Service pages

| # | What looks wrong | Why it hurts | Required change | P |
| --- | --- | --- | --- | --- |
| C1 | All five pages are the same template in the same order: hero with a spec card, 3-column problem, 6-cell deliverables box grid, feature, use-case rows, 5-step process, FAQ, three related cards, CTA | Websites, eCommerce, Automation, AI and Marketing all look the same. The brief asks for distinct visual storytelling | Give each service its own hero visual: a browser frame with a page layout (Websites), product to checkout to order (eCommerce), a workflow node graph (Automation), a conversation with captured fields (AI), and an acquisition funnel (Performance). Deliverables get a layout per service: anatomy list, connected flow or stage ladder | P1 |
| C2 | The hero aside is a generic pricing spec card on every page | It is the first visual of each page and says nothing about the service | Move the price and basis into a slim facts row under the hero copy; give the hero visual to the service illustration | P1 |
| C3 | The deliverables grid is boxed with tiny square markers | Template look | Replace with per-service layouts (C1) | P1 |
| C4 | Related services use three white cards with an empty arrow row | Weak ending | Use compact link rows inside the final CTA area | P3 |

## D. Inner pages

| # | Page | What looks wrong | Required change | P |
| --- | --- | --- | --- | --- |
| D1 | Work | One case study shown as a component; the page title repeats the client name above it. The "standard" rules are a three-column copy of the problem layout | Make Patna Fashion a full case-study composition (overview, what we did, the result and how to read it) with the brief / approach / result structure. Keep the honest caveat | P1 |
| D2 | About | Same founder section as the homepage, then "Three disciplines" in three columns: repetition | Use the pillar triptych component; vary layouts | P2 |
| D3 | Pricing | The hero aside duplicates the four fee types, which are repeated again directly below | Replace the aside with a summary of starting prices | P2 |
| D4 | Process | The five steps are cramped: five columns of 13 px text | Use a vertical timeline at large size with a sticky heading | P2 |
| D5 | Services index | Repeats the homepage services rows and pillar cards exactly | Inherits the new pillar triptych; acceptable once B5 is fixed | P3 |

## E. Mobile (390 px)

| # | What looks wrong | Required change | P |
| --- | --- | --- | --- |
| E1 | The homepage is about 22,900 px tall, mainly because of Pillars (three long cards) and Problems | Fixing B4, B5 and B9 shortens it substantially | P1 |
| E2 | The hero illustration's overlapping cards fill the width and the label floats | Fixed by recomposing the hero (B1) | P2 |
| E3 | Demo tabs scroll sideways with the last tab cut off, which is acceptable; the stage is empty (B7) | B7 | P2 |

## Priorities for this pass

1. Design-system fixes: A1, A2, A3, A5.
2. Homepage: B1, B4, B5, B7, B9, then B3, B10.
3. Distinct service pages (C1–C3) and the Work page (D1).
4. Process (D4) and Pricing (D3), followed by mobile review and polish.
