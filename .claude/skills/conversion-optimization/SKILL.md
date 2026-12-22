---
name: conversion-optimization
description: Conversion-focused UX for the Dev2Scale site — CTA hierarchy, user journeys, trust building, objection handling, lead capture and contact-form design. Use when adding or changing CTAs, forms, page flow, pricing presentation, or anything meant to generate enquiries.
---

# Conversion Optimisation

## When to use
Placing CTAs, designing a page's section order, building/altering the contact form, writing
pricing or FAQ content, or reviewing why a page might not generate enquiries.

## The visitor's questions (answer in this order on every key page)
1. What do you do? (hero headline)
2. Is it for a business like mine? (sub-headline, industries)
3. Do I have this problem? (problem section, in their words)
4. How does it work / what do I get? (pillars, deliverables, demo)
5. Can I trust you? (real work, process, founder-led, scope in writing)
6. How do we engage? (three models; scope & investment agreed in writing)
7. What happens next? (process, FAQ, CTA)

## CTA hierarchy
| Level | Label pattern | Destination | Style |
| --- | --- | --- | --- |
| Primary | "Book a free consultation" | `/contact` (form + booking) | `Button variant="primary"` |
| Secondary | "Explore our work", "See how it works" | in-site page/anchor | `variant="secondary"` |
| Tertiary | "WhatsApp us", "Book a call" | external channel | `variant="ghost"` / text link |

- One primary CTA per viewport. The nav always carries the primary CTA.
- Service pages: primary CTA in hero, after the demo/case, and in the final band.
- CTAs describe the outcome for the visitor, never "Submit" or "Click here".

## Trust without fabrication
Use: real project (Patna Fashion, with caveat), written scope and investment, a concrete process with
deliverables, founder-led working model, technologies used, demos labelled as demos,
ownership ("you own the accounts and the code").
Never: fake logos, testimonials, counters, "trusted by 100+", urgency timers.

## Objection handling (map to FAQ + copy)
Cost → written scope and investment before anything starts; no public ranges. Time → stated timelines only from content data.
Risk → staged payments (50/30/20), 30-day support. Fit → "Not sure yet" form option.
Ad spend → always state it is separate. Existing tools → "we work with your CRM/stack".

## Story-led conversion (homepage)
The homepage follows Understand → Recognise → Envision → Trust → Act (see
`DEV2SCALE_STORYBOARD.md`, `DEV2SCALE_CONVERSION_MAP.md`).
- Build confidence before asking: no mid-story "Book now" bands; one primary action
  ("Book a free consultation") in the hero, navbar and closing chapter.
- Let the visitor name their problem: the closing gap picker (`home/GapPicker`) pre-fills the
  form's support type and starts the challenge in their words. Never overwrite text they typed.
- Contextual CTAs: service pages link to `/contact?need=<slug>` (mapping in `src/lib/prefill.ts`);
  the form pre-selects the support type. Keep the destination one form, not many.

## Contact form rules
- ≤ 8 visible fields (name, business, email, phone, challenge, kind of help, timeline, budget);
  only name, email/phone and the challenge are required. Selects are optional qualifiers.
- Labels always visible (no placeholder-as-label). Errors inline, specific, announced
  (`aria-live`). Preserve input on error.
- Submit button states: idle → "Sending…" (disabled) → success panel only after the API
  returns `ok: true`.
- If delivery is not configured, hand the pre-filled brief to WhatsApp/email. Never show a
  "not switched on" or disabled notice.
- Offer an alternative channel next to the form (WhatsApp only if configured).

## Checklist
- [ ] First viewport has headline, sub-headline, primary + secondary CTA.
- [ ] Every page ends with a CTA band.
- [ ] No service prices; ad spend described as separate and paid by the client.
- [ ] No dead buttons; every CTA href resolves.
- [ ] Form tested: empty submit, invalid email, success, server failure.
