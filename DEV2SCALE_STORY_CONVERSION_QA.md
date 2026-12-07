# Dev2Scale — Story & conversion QA report

Date: 2026-12-07. Covers the story-driven rebuild described in `DEV2SCALE_STORYBOARD.md`,
`DEV2SCALE_CONVERSION_MAP.md` and `DEV2SCALE_KEEP_IMPROVE_REBUILD.md`. Reference research:
`docs/design-research/POLAREIN_MOTION_STUDY.md` (site accessed in a real headless Chrome;
hover captures were blank and no video was recorded — stated in the study).

## 1. What changed

### Homepage — one story, one motif
The customer journey line (`visuals/JourneyLine`, data in `content/journey.ts`) runs through
the page: Discover → Visit → Enquire → Reply → Record → Follow up → Customer, with six gaps
between them. Each gap is one of the six existing problems, copied verbatim.

| Act | Section | What the visitor sees |
| --- | --- | --- |
| Understand | `home/Hero` (night) | Point of view: "Good businesses lose customers in the gaps." Customers flow along the journey line and some fall out at the gaps. CTAs: Discuss your business / See where customers drop off (#gaps). |
| Recognise | `home/Gaps` (canvas, new) | The same line, pinned on desktop (lg+). Scrolling highlights one gap at a time with the visitor's own words and its cost. Mobile/reduced: a stacked list with a six-segment track per gap. |
| Envision | `home/ConversionMachine` (night, evolved) | "Close the gaps, and the journey becomes one system." The same line inside the machine card closes gap by gap (check marks) as the lead moves through the stations; each station names the gap it closes and the capabilities involved instead of a pillar label. |
| Trust | `home/Chapters` (rebuilt) → demos → work → `Credibility` (moved) → process → pricing → about → FAQ | "We think in journeys. We build in details." One artefact switcher (website, store, workflow, AI receptionist, campaign) with the decisions behind each, replacing three poster-scale pillar chapters. Credibility now follows the proof. Process reframed as "What happens after you get in touch". |
| Act | `FinalCTA withGaps` (night) | "Every business leaks somewhere. Let's find yours." The six gaps return as chips; choosing one pre-fills the form's support type and starts the challenge. |

Also: `motion/StoryRail` (xl+ chapter index), rounded-top overlaps between the first three
chapters, Marquee band removed, `EnquiryJourney` relocated to the Solutions hero (now night).

### Conversion & qualification
- Form: 8 fields (3 required as before). New optional **Timeline** select (`timelineOptions`
  in `content/agency.ts`), validated in `lib/enquiry.ts`, included in the email ("Timeline"
  row) and the webhook payload (spread). Labels reworded: "Tell us where you're stuck",
  "What's the challenge right now?", "Kind of help".
- Pre-fill (`lib/prefill.ts`): gap chips send an event; `/contact?need=<slug>` pre-selects the
  support type. Text the visitor typed is never overwritten.
- Contextual CTAs: service page hero + closing CTA → `/contact?need=<slug>`; custom
  automation quote → `?need=automation`; Patna Fashion "Plan a campaign like this" →
  `?need=marketing`.
- Delivery architecture unchanged; success is still shown only after `/api/contact` returns
  `ok: true`.

### Skills & docs (improved, none duplicated)
`premium-agency-design` (story structure rules), `motion-system` (kit table, one-motif
choreography), `conversion-optimization` (story-led conversion, 8-field rule). `CLAUDE.md`
direction and folder map updated.

### Tooling
`next.config.mjs`: `distDir` reads `NEXT_DIST_DIR` (default `.next`) so a production QA build
can run beside `npm run dev`; `/.next-qa/` git-ignored. Note: `next build` with that variable
rewrites `tsconfig.json` to add `.next-qa/types` — restore it afterwards
(`git checkout -- tsconfig.json`), as done in this run.

## 2. Verification

| Check | Result |
| --- | --- |
| `npm run typecheck` | Pass |
| `npm run lint` | Pass, no warnings |
| `npm run build` (into `.next-qa`) | Pass — 21 static pages; `/` first load 174 kB |
| Production smoke test (`next start`, port 3100) | All routes 200; unknown route 404; `GET /api/contact` 405; story content server-rendered |
| Responsive sweep: 15 routes × 375/390/768/1024/1440/1920 | 90/90 clean — no horizontal overflow, no overflowing elements, one h1, no console errors |
| Story chapters visually inspected | 1440, 1024, 390 (hero, pinned gaps at 3 depths, machine at 3 depths, final CTA) |
| Reduced motion (emulated) | Gaps → stacked list (1.5 viewports instead of 420vh pin); machine stacked; hero h1 untransformed; no hydration warnings |
| Keyboard | Artefact tabs: arrows, Home/End, wrap-around, single tab stop, panel follows selection. Gap chips: Enter works, `aria-pressed` set. Story rail: all 5 anchors resolve. |
| Pre-fill | Chip → service + message set; typed text preserved on a second chip pick; `/contact?need=automation` pre-selects "Automation / AI system" |
| Contact API | A submission without a fill-time stamp is rejected as spam (honest error, no false success) |

## 3. Issues found and fixed during QA
- Hero secondary CTA ran off-screen at 1440 → stacked CTAs at lg.
- Active gap marker too faint → dashed ring on the active gap.
- Machine card labels collided ("Follow up" / "Customer") → compact centred labels; lead
  token now rests on the next touchpoint instead of over a check mark.
- "How we think about a AI receptionist" → article chosen from the noun.
- Artefact panel lagged the selected tab (~0.6s) → exit shortened to 150ms.

## 4. Not done / limitations (honest list)
- **Form success path not tested end to end**: no `RESEND_API_KEY`/`CONTACT_WEBHOOK_URL` in
  this environment, so the form correctly shows its "not switched on yet" notice.
- **Compact navbar morph** not built; the existing solid-on-scroll navbar is kept.
- **Scroll-linked arc transitions** not built; static rounded-top overlaps instead.
- **Inner pages**: only contextual CTAs and the Solutions hero changed. Process-page
  engagement answers and Work-page approach framing beyond the CTA were not rewritten.
- `ScrollProgress` still shows on the homepage alongside the story rail.
- About (`FounderNote`) remains its own section rather than merged into engagement.
- Real-device testing (iOS Safari, Android Chrome) not performed — headless Chrome only.
- Performance not profiled beyond bundle size; the hero dot animation pauses off-screen and
  under reduced motion.

## 5. Facts still needed from the business
None new. All copy reuses existing problems, FAQ and service facts; the only client result
shown remains Patna Fashion (₹2L+, client-reported, attribution not isolated).
