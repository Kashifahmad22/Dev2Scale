---
name: dev2scale-brand
description: Dev2Scale brand identity, positioning, voice, colour and type rules, and the list of claims Dev2Scale may and may not make. Use whenever writing or reviewing any user-facing copy, choosing colours or fonts, naming a section, or deciding how to describe what Dev2Scale does.
---

# Dev2Scale Brand

## When to use
- Writing or editing any visible text (pages, metadata, alt text, emails, form messages).
- Introducing a colour, font, icon or illustration.
- Reviewing a page for "does this sound like us?".
- Any time a number, client name, result, partnership or credential is about to appear.

## Positioning (memorise this)
**We build digital experiences, automate business operations, and help businesses grow.**

Philosophy: **BUILD → AUTOMATE → GROW**. Dev2Scale is a *digital growth and automation
partner*. The differentiator is the connection between the three layers — a website that
captures enquiries, automation that answers and routes them, and marketing that brings the
right people in, measured end-to-end. We do not sell "a website" or "ads" in isolation.

| Pillar | What it is | Value we lead with (not the tech) |
| --- | --- | --- |
| Build | Business websites, landing pages, eCommerce, web apps, redesigns | Looks established, explains the offer, turns visits into enquiries |
| Automate | AI workflows, AI receptionist/voice, WhatsApp automation, lead capture & qualification, follow-ups, CRM integration, booking, n8n | Every enquiry answered and recorded; less repetitive work |
| Grow | Performance marketing, Meta Ads, lead gen, CRO, marketing automation, campaign strategy | Spend tied to enquiries and sales, not clicks |

Audience: emerging D2C brands, growing SMEs, ambitious scaling businesses. Local businesses are
welcome but never the headline. Primary market India, international clients welcome.
No service prices in public copy.

## Voice
- Confident, plain, specific. Short sentences. Active voice.
- Talk about the visitor's business, not about AI.
- Prefer concrete nouns: "missed calls after 7pm", "enquiries sitting in an inbox".
- Never: "revolutionise", "supercharge", "cutting-edge", "unlock", "10x", "seamless",
  "world-class", "leverage synergies", "game-changer", emoji in headings.
- British/Indian English spelling is acceptable; be consistent within a page
  (site default: "optimise", "organisation").
- Headlines are two-tone; the second clause is muted.

## Claims policy (hard rules)
May say: services we offer; our process; how we engage (written scope, no public prices);
technologies we work with; that demos are demonstrations; client-reported results with
their source and caveat.

Must NOT say or imply (unless the user supplies verifiable evidence):
- Numbers of clients/projects, years of experience, revenue generated, response-time
  guarantees, uptime/SLA promises, ROI percentages.
- Client logos, testimonials, ratings, reviews, awards, certifications, "partner" status
  with Meta/Google/OpenAI/etc.
- Office addresses, company registration, GST numbers.
- That an advertising campaign alone caused a sales figure.
- Industry statistics without a named, checkable source.

If copy needs a fact we do not have: leave a config field empty (renders nothing) and list it
in the QA report — never write a plausible placeholder.

## Visual identity (summary — tokens live in `tailwind.config.ts`)
- Obsidian (`#03050C`, `#070B18`, `#0D1426`) with cool white type; no light sections. About 90% of
  any screen.
- Ember `#FFA81F → #FA5A1E` = spark, problems, attention, Grow. Electric blue `#1C93FF → #0757F2` =
  systems, clarity, results, Build and Automate. No cyan, beige or purple.
- Logo: `components/ui/Logo` (vector mark + Montserrat "dev2scale" wordmark, "dev" in
  ink/white, "2scale" in blue). Don't redraw, recolour, stretch or add effects to the mark;
  the logo gradients may light accents, the ember button and the hero glass.
- Type: Inter Tight (display and body), JetBrains Mono (labels, indices).
- The one 3D object is our own mark, as lit glass, in the homepage hero. No stock 3D, robots,
  purple gradients or glassmorphism stacks.

## Checklist
- [ ] Copy explains what/who/why/next-step within the first screen of the page.
- [ ] Every number traces to `content/` data with a source.
- [ ] Pillar colours used only as markers/accents.
- [ ] No banned words; no invented proof.
- [ ] CTA wording matches the CTA hierarchy in `conversion-optimization`.
