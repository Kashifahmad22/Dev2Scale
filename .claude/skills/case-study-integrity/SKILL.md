---
name: case-study-integrity
description: Rules for presenting Dev2Scale's real projects credibly — what counts as verified, how to label client-reported or estimated results, attribution caveats, and the absolute ban on fabricated clients, results, testimonials or logos. Use whenever touching work/case-study content, results, metrics, testimonials, logos or demo labelling.
---

# Case-Study Integrity

## When to use
Editing `workItems` in `src/data/agency.ts`, the Work page, the Selected Work section,
any metric/number, testimonial, logo, or anything labelled "demo".

## Evidence levels (every metric must carry one)
| Level | Meaning | Allowed wording |
| --- | --- | --- |
| `verified` | Dev2Scale holds platform data or documents and the user confirmed | "Measured in Meta Ads Manager", "from the store's order export" |
| `client-reported` | The client told us; we have not audited it | "Reported by the client", "according to the business" |
| `team-reported` | Dev2Scale supplied the figure; no export on file | "Reported by Dev2Scale" |
| `estimate` | Projection or model | "Estimate", never shown as a result |

Store the level in `CaseStudyMetric.evidence` and render it next to the number.

## Attribution
- Sales during a campaign ≠ sales caused by the campaign. Unless incrementality or
  tracked conversions are established, say "sales during the campaign window" and add a
  note that other factors (walk-ins, season, existing customers, offers) contributed.
- Do not convert reported sales into ROAS/ROI.

## Current facts on record
Source of truth: `src/data/work.ts`, traced in `DEV2SCALE_EVIDENCE_INVENTORY.md`.

**Patna Fashion — Durga Puja Meta campaign (client project)**
- Use only this wording: "₹2 lakh+ in business-reported sales during the campaign
  period, alongside approximately ₹2,000 in Meta advertising spend."
- Always add the attribution note: "Sales were reported by the business during the
  campaign period. The full amount has not been independently attributed to
  advertising."
- Never call it ROAS, and never say "in two days".
- Campaign delivery, supplied by the founder on 23 Dec 2026: 138 calls, ₹14.11 per call, 80,000+
  impressions. Evidence level `team-reported` ("Reported by Dev2Scale") until an Ads Manager export
  for those dates is on file.
- Verified, but for the **whole account** (7 Nov 2023 – 7 Dec 2026): 445 calls
  placed, ₹21.94 per call, 11 campaigns. Always label these as account totals.
- The spend figure is not reconciled. The Ads Manager CSV shows ₹347.64 for one
  campaign; see the inventory.

**Ghar Beyond — website (client project)**
- Live at gharbeyond.com. Screenshots are captured from the live site.
- No traffic, enquiry or booking numbers exist.

**PSH Sarees & Ethnic Wear — eCommerce store (client project)**
- PSH (Patna Saree Handloom) is Patna Fashion's saree sister brand, with the same
  owner (the user confirmed this on 13 Dec 2026).
- Status: "Built · launching soon". The domain is `patnasarihandloom.com` (user,
  13 Dec 2026). Links stay on the Vercel preview, labelled "Launching at …", until
  `pshStore.domainLive` is true. Never show `psh.com`: it belongs to someone else.
- Ad results (P4, verified): 92 calls placed and ₹1,517.33 spent across the three
  ad sets visible in the screenshot. Always say "calls placed", "these ad sets",
  never store sales or ROAS. The Chhath puja campaign (64 calls) is inside the
  Patna Fashion account's 445 total and must not be added to it.
- The admin screenshots show the store's first pre-launch order (₹2,940). Caption
  it as not a result and never quote it in copy.
- No store sales or traffic numbers exist. The ₹2L+ result belongs to the
  showroom's campaign and must never be attached to the store.

**Patna Fashion — AI call agent (client project)**
- Capabilities and status are unverified, so `callAgent.capabilities` stays `[]`
  and `status` stays `null`.
- Do not describe what it does.

**Real estate voice agent — demo call (`/work/real-estate-voice-agent`)**
- Our own recorded Hindi test call on Vapi (24 Dec 2026), as an edited film and a
  cropped full recording. The answers are sample answers.
- Always tag it as a demo. Never say real estate agents or builders use it, and
  never name the business heard in the original recording.
- Never publish the uncropped recording: it shows account details, browser tabs
  and the agent's private instructions.

**Testimonials:** none approved. The 23 Dec 2026 brief holds drafts we wrote for three owners; they are not
quotes and must not be published until each owner approves the wording. `src/data/testimonials.ts` is empty, and
`VerifiedQuoteSlot` renders nothing. To request feedback, use
`docs/client-feedback-request.md`.

## Status and evidence handling
- Every portfolio entry has `status: "client-project" | "prototype"`, shown with
  `StatusTag`. Prototypes get the dashed style and never share a client project's
  framing.
- Original uploads (unredacted) go in `.evidence-private/`, which is gitignored.
  Public copies go in `public/images/work/<project>/` as WebP.
- Never overwrite an original.
- Redact phone numbers, names, emails, account IDs and medical details with a
  labelled block ("Phone number redacted"). Do not use blur. Say so in the caption.
- Transcripts:
  - Quote them only.
  - Replace personal details with `[name]`, `[phone number]` and similar.
  - Never invent a line.

## Hard bans
- Inventing clients, logos, testimonials, quotes, ratings, star icons, review counts.
- "Trusted by", "X+ clients", "Y projects delivered" without data.
- Placeholder cards that look like work ("Your project here", lorem results).
- Stock "team" photos presented as staff.
- Demos that look like a real client's system. Every demo shows a visible
  "Demonstration · illustrative data" label and uses obviously fictional business names.

## Adding a real case study
1. Get from the user: client name + permission, service, period, what was done, numbers +
   their source, media with permission.
2. Add it to `src/data/work.ts` with a `ProjectSummary` (`status`, `touchpoints`, `ctaHref`), `Figure`s with evidence levels and captioned `Shot`s; add a route under `src/app/work/<slug>` (metadata + sitemap) and an entry in `portfolio`.
3. Service pages still read the short `workItems` entry in `agency.ts` via `CaseStudyFeature` — keep its wording identical to work.ts.
4. Record every asset in `DEV2SCALE_EVIDENCE_INVENTORY.md`; note decisions in the QA report.

## Checklist
- [ ] Every number has an evidence label and source.
- [ ] Wording matches the evidence level.
- [ ] No empty placeholder "work" visible to visitors.
- [ ] Demos labelled.
