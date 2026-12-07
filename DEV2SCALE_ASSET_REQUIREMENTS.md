# Dev2Scale — Asset requirements

Missing items, in priority order. The site already works without them: each gap renders nothing
or an honest "not published yet" state. Supply an item and the field in `src/content/work.ts` it
unlocks; no layout work is needed.

## 1. Patna Fashion AI call agent — needed before any capability is shown

Nothing about the agent could be verified: no code, no Vapi/Retell config, no call log, no recording.
The site currently says only that Dev2Scale built a call agent for Patna Fashion and that details are
published once verified (`callAgent` in `src/content/work.ts`).

Please provide:

- **Status:** live on the shop's number / piloted / working prototype. And since when.
- **Platform and integrations**, as they actually exist: Vapi assistant export or screenshot of its
  settings, any tools/functions, where call summaries go (WhatsApp, sheet, CRM).
- **What it does on a call:** language(s), what it answers (timings, location, offers?), what it
  captures, when it hands over to staff.
- **What it does not do** (e.g. no payments, no stock lookup).
- **One real call:** recording or transcript with customer details removed, plus the customer's
  consent or a staff test call.
- Owner's permission to describe it publicly.

## 2. Durga Puja campaign — reconcile the spend figure

- Ads Manager export or screenshot **filtered to the Durga Puja campaign dates** (Campaign name,
  Amount spent, Results, Reach, date range). The on-file export (19 Sep – 18 Oct) shows ₹347.64 for
  one campaign, which does not match "approximately ₹2,000".
- The exact campaign window (start and end dates).
- How the ₹2 lakh+ sales figure was reported (owner's statement, POS total, register) and for
  which dates. It stays labelled "business-reported" either way.

## 3. Confirmations (yes/no is enough)

- That Dev2Scale ran **all 11 campaigns** in the Patna Fashion ad account (7 Nov 2023 – 7 Dec 2026).
  The case study shows the account totals as "the ad account's totals", not as Dev2Scale's results,
  but please confirm.
- Owner's permission to show Patna Fashion's creatives, name and store address (public in their
  ads, but ask).
- GharBeyond owner's permission to feature the site as a case study (it is live and public).
- Who produced the 5 Oct 2026 Patna Fashion video with the **"Damsonic Digital"** watermark. If
  it's ours, it can join the creative gallery.
- Whether the **Patna Sari Handloom** account work (screenshot P4) should become its own case study.

## 4. Dental receptionist — only if you want a real dental example

- A test call recorded against **your dental configuration** (the "Sophia" script), not the Vapi
  Riley template, with any personal details either fictional or removed. The demo would then quote
  dental dialogue instead of the template's primary-care call.
- Do **not** name the clinic in the script publicly unless the clinic gives written permission.

## 5. Client feedback

- Send the two messages in `docs/client-feedback-request.md`.
- Add replies to `src/content/testimonials.ts` with `permission: "granted"` and the date you got it.
  Nothing is displayed until then.

## 6. Nice to have

- GharBeyond: when it launched, what the client had before (no site? social only?), anything the
  client said about enquiries since. Only what they confirm.
- A short screen recording of the GharBeyond planner sending to WhatsApp (MP4, ≤ 15 s, no phone
  numbers visible) to replace the still frame in the planner step.
- Patna Fashion: a photo of the storefront taken by/for Dev2Scale (with permission).
