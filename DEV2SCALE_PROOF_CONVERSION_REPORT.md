# Dev2Scale — Proof & conversion upgrade: report

The brief was "FINAL CREDIBILITY & CONVERSION UPGRADE". This report records what
shipped, how it was verified, and the limits that still apply.

Related documents:
- `DEV2SCALE_EVIDENCE_INVENTORY.md` — every asset, and what may be shown publicly.
- `DEV2SCALE_ASSET_REQUIREMENTS.md` — what is still needed from the business.
- `DEV2SCALE_CASE_STUDY_CONTENT.md` — the narratives and the conversion logic for
  each section.
- `docs/client-feedback-request.md` — the two feedback requests to send to clients.

## 1. What shipped

### Routes
- `/work` — rewritten as an editorial index with 4 entries.
- `/work/gharbeyond` — new.
- `/work/patna-fashion` — new. It includes the `#call-agent` section.
- `/work/ai-receptionist-prototype` — new.

All of them are in `sitemap.ts`. Every page sets its metadata through
`buildMetadata`. The two night-hero routes are added to `DARK_HERO_ROUTES`.

### Homepage
The homepage story is preserved: hero, gaps, connected journey, and expertise
(chapters). Two things were added:
- **`home/ProofChapter`** (`#work`) is a set of teasers:
  - Ghar Beyond, followed by Patna Fashion.
  - A bridge to the call workflow ("445 calls placed. Every one needs answering").
  - Then the existing demos, process and FAQ.
- **`ClientFeedback`** sits before the final CTA. It renders nothing until a
  testimonial with granted permission exists.

The old generic `ProjectShowcase` section is gone from the homepage. Its component
file is kept but unused.

### Components

| Component | Purpose |
| --- | --- |
| `ui/DeviceFrame` | `BrowserFrame`, `PhoneFrame`, `EvidenceShot` and `StatusTag`. Prototypes get a dashed tag. |
| `sections/work/ScreenWalkthrough` | A sticky browser frame that crossfades between real screens as the visitor scrolls. Mobile shows the frames inline. |
| `sections/work/CallReplay` | The interactive four-moment call: tabs, staged lines, the call record filling in, and next actions. |
| `sections/work/JourneyStrip` | The homepage journey reduced to a strip, with the stages each project strengthens lit. |

### Content
- `content/work.ts` — all portfolio facts.
- `content/testimonials.ts` — empty and permission-gated.
- `agency.ts` — the Patna Fashion `workItem` on the service pages is reworded to
  the required sentence. The old "two days" claim is removed.

### Assets
In `public/images/work/`:
- 9 Ghar Beyond screens, captured from the live site.
- 4 Patna Fashion images. Phone numbers are redacted and the account ID is cropped
  out.

Originals are in `.evidence-private/`, which is gitignored. No original was
overwritten.

### Contextual CTAs
| Page | CTA | Prefills the form with |
| --- | --- | --- |
| Ghar Beyond | "Need a website that presents your business professionally?" | `need=websites` |
| Patna Fashion | "Looking to make your advertising accountable to business outcomes?" | `need=marketing` |
| AI receptionist | "See how it could support your customers" | `need=ai-systems` |

### Docs and skills
- CLAUDE.md: the folder map and the Patna Fashion fact are updated.
- `case-study-integrity` skill: facts on record, status and redaction rules, and
  the steps for adding a case study. The skill was updated in place, not
  duplicated.

## 2. Integrity decisions

- **Patna Fashion outcome.**
  - It uses the exact sentence from the brief and always carries the attribution
    note.
  - It is never called ROAS. The page explains why.
  - The verified Ads Manager figures (445 calls placed, ₹21.94 per call, 11
    campaigns) are labelled as **whole-account totals, 7 Nov 2023 – 7 Dec 2026**,
    not the Durga Puja campaign.
  - The page states that a call placed is not an answered call or a sale.
- **AI call agent.**
  - No implementation, recording or configuration was found, so the site publishes
    **no capabilities and no status**.
  - It shows only the verified problem (calls placed) and a pending note.
- **"Dental" receptionist.**
  - The uploaded transcript is a Vapi template test call for a **fictional
    primary-care clinic**, not a dental call.
  - The demo is labelled "Prototype · demonstration" and quotes the transcript.
  - Personal details are replaced with placeholders.
  - The page admits the test said "reserved" when no live calendar was connected.
  - The dental rules come from our configuration. The practice is not named.
- **Ghar Beyond.** The page says plainly that no traffic, enquiry or booking
  numbers exist.
- **Excluded assets:**
  - The Patna Sari Handloom screenshot.
  - The Damsonic-watermarked video.
  - The receptionist screenshots, which contain personal details.
  - The unrelated Meta targeting screenshots.
- **Testimonials.** None exist and none are invented. The section stays hidden.

## 3. QA results (7 Dec 2026)

| Check | Result |
| --- | --- |
| `npm run typecheck` | Pass |
| `npm run lint` | Pass (no warnings) |
| Production build (isolated `.next-qa`) | Pass. 24 routes, all 4 work routes static. Largest first load is `/` at 170 kB. |
| Production smoke test | All routes return 200, including the WebP assets and `/_next/image` |
| Overflow sweep: 20 routes × 375 / 768 / 1024 / 1920 (dev) and × 390 / 1440 (prod) | 0 overflow after fixes |
| Broken images | None |
| Console errors | None. The only error is the expected 404 on the test route. |
| Visual review, 1440 and 390 | Key sections of `/`, `/work` and the 3 case studies (hero, gallery, outcome, replay, teasers) |
| CallReplay keyboard | Arrows, Home and End move between tabs with wrap-around. Roving tabindex is correct and the panel follows the selection. |
| Reduced motion | CallReplay shows lines immediately. The ScreenWalkthrough crossfade and the incoming-call ping are disabled. The final state is fully visible. |
| Contact prefill | `need=websites` → Website, `need=marketing` → Performance marketing, `need=ai-systems` → Automation / AI system |

### Fixed during QA
- JourneyStrip labels collided ("FOLLOW UP" ran into "CUSTOMER") in narrow
  columns. Labels now wrap with tight leading.
- `PhoneFrame` stretched to the grid row height, leaving a dark gap under the
  creatives. It is now `h-fit self-start`.
- On the Patna Fashion hero, the ₹2L+ figure and its label were cramped at 390.
  They now stack on mobile.
- At 375, the long CTA labels overflowed by 37px because the Button uses nowrap.
  The case-study CTAs now wrap on small screens.
- The call-agent copy implied verified operation ("so that ringing phone is
  handled"). It now describes what the agent was designed for.
- The ProofChapter claimed that "Those ads produced 445 calls", implying the
  Durga Puja campaign alone. It is now worded as account-wide.

## 4. Known limitations / open items

1. **Durga Puja spend is not reconciled.**
   - The brief says about ₹2,000.
   - The only season export (19 Sep – 18 Oct 2026) shows one campaign,
     PSH-Lead-Test, at ₹347.64.
   - The site shows the reported figure, labelled client-reported. Please confirm.
2. **AI call agent.** Its status, platform, capabilities and a real call with
   permission are needed before anything more is published
   (`DEV2SCALE_ASSET_REQUIREMENTS.md` §1).
3. **Permissions not yet on file:**
   - Ghar Beyond screenshots.
   - The Patna Fashion creatives and the Ads Manager screenshot.
   - Confirmation that all 11 campaigns in the account were run by Dev2Scale.
4. **Testimonials.** Send `docs/client-feedback-request.md`. The section appears
   automatically once a reply is added with `permission: "granted"`.
5. **Optional.** A real dental test call against our configuration would let the
   prototype quote a dental conversation instead of the template clinic.
6. **Not tested:**
   - Real devices; only headless Chrome was used.
   - Safari and Firefox.
   - Screen reader announcements; the ARIA structure was checked, not audio.
7. **Unused code.** `ProjectShowcase.tsx` is no longer used. It can be deleted in a
   later clean-up.
