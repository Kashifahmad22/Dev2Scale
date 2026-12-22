# CLAUDE.md — Dev2Scale website

Instructions for Claude Code (and humans) working in this repository.

## The business

Dev2Scale is a team building connected growth, web and automation systems for
emerging D2C brands, growing SMEs and ambitious scaling businesses, primarily in
India, also serving international clients. Local small businesses are welcome, but
never headline-dominant.

**No public service pricing.** There is no `/pricing` page and no package or tier
prices anywhere. Say "Scope & investment agreed in writing before anything starts".
Case-study figures (ad spend, sales, cost per call) are evidence and stay.

**Positioning:** We build digital experiences, automate business operations, and
help businesses grow. **Philosophy:** BUILD → AUTOMATE → GROW.

- **Build** — business websites, landing pages, eCommerce, custom web apps, redesigns.
- **Automate** — AI workflows, AI receptionists/voice agents, WhatsApp automation,
  lead capture & qualification, follow-ups, CRM integrations, booking, n8n.
- **Grow** — performance marketing, Meta Ads, lead generation, CRO, marketing
  automation, campaign strategy.

The differentiator is connecting the three into one growth system. Full brand
rules: `.claude/skills/dev2scale-brand/SKILL.md`.

## Non-negotiable: no fabricated claims

Never add invented clients, logos, testimonials, ratings, statistics, awards,
certifications, partnerships, addresses, team members, years of experience or
results. The only client result on record is **Patna Fashion — "₹2 lakh+ in
business-reported sales during the campaign period, alongside approximately ₹2,000
in Meta advertising spend"**. It is client-reported and not attributed, so never
call it ROAS. Portfolio facts live in `src/data/work.ts`. If content needs a fact we do
not have, leave the config field empty (the UI renders nothing) and list it in the
QA report. Demos must be labelled as demonstrations. Never publish service prices. See `.claude/skills/case-study-integrity/SKILL.md`.

## Stack

Next.js 14.2 (App Router) · React 18 · TypeScript (strict) · Tailwind CSS 3.4 ·
Lucide React. Motion is plain CSS. No UI kit, no form library, no CSS-in-JS.
Do not add dependencies without a documented reason.

```
src/app/            routes (server components), api/contact, sitemap, robots,
                    icon.svg, opengraph-image, not-found, error
src/components/
  layout/           Navbar, Footer, PageHero, LegalShell
  ui/               Button, Container, Section, SectionHeading, Reveal, Accordion,
                    Breadcrumbs, JsonLd, Logo, DeviceFrame (Browser/Phone
                    frames, EvidenceShot, StatusTag) …
  sections/         home/*, demos/*, work/* (CaseStudy, CaseNav, ScreenGallery, ShotTabs,
                    WorkGrid, CallReplay, JourneyStrip), ContactForm, FAQSection,
                    FinalCTA, EngagementModels, OwnershipTable, ServicePage …
  story/            SystemDiagramSlot, DualLensShowcase, VideoWalkthroughFrame,
                    VerifiedQuoteSlot, ClientLogoStripSlot, BeforeAfterCompare,
                    FounderPortraitCard — empty data renders nothing
  motion/           ScrollProgress (see motion-system skill)
  visuals/          BookedEnquiry (homepage example) + product illustrations with fictional
                    businesses: EnquiryJourney, WebsiteMock, StoreMock, WorkflowCanvas,
                    CallConsole, CampaignBoard
src/data/           agency.ts (engagement models, work, process, terms), home.ts,
                    founder.ts (portrait + bio), systems.ts (diagrams), media.ts
                    (Loom links, client logos, before/after), ownership.ts,
                    services.ts, demos.ts, work.ts (portfolio + case studies),
                    testimonials.ts (permission-gated) — typed data, no JSX
src/config/site.ts  identity, contact channels, nav, footer
src/lib/            seo.ts, schema.ts, contact.ts, utils.ts
```

## Design system

Tokens are defined once in `tailwind.config.ts` (mirrored as CSS variables in
`src/app/globals.css`). Use token classes, never raw hex in components (mock UI
inside illustrations excepted).

| Token | Value | Use |
| --- | --- | --- |
| `canvas` | `#FAF8F4` | page background (warm white) |
| `paper` | `#F3F0E9` | alternate section background |
| `card` | `#FFFFFF` | cards, mock UI |
| `night` | `#070B1F` | dark bands, footer |
| `ink` / `ink-soft` / `ink-muted` | `#0B1533` / `#434C69` / `#4C546E` | text |
| `accent` | `#0B5FE8` (logo blue) | primary actions, **Build** |
| `signal` | `#08788C` | restrained cyan, **Automate** |
| `ember` / `ember-bright` | `#B8480A` / `#FF8A2A` | logo orange, **Grow**; `ember` is the only text-safe shade on light |
| `brand-amber/orange/sky/blue` | logo gradient stops | logo mark, brand gradients, thin accents only — never text |
| `line` | navy @ 10% | hairlines |

Logo: `ui/Logo` — vector mark (`< >` with rising bars, ember → blue) + `font-brand`
Montserrat wordmark "dev2scale"; same mark in `app/icon.svg` and `opengraph-image`.

Type: `font-display` Bricolage Grotesque (headings), `font-sans` Inter (body),
`font-mono` JetBrains Mono (labels/indices), `font-serif` Instrument Serif italic
**only** in closing moments (final CTA, 404). Headings are two-tone: second clause in
`text-ink-muted` (dark: `text-white/45`), same font. Display sizes: `text-display-2xl`
(home hero), `-xl`, `-lg`, `-md`. Layout: `Container` (max 77.5rem), `Section`
(`tone="canvas|paper|night"`), `SectionHeading` (marker bar + eyebrow), `PageHero`
(`tone`, `wideAside`). Reading scale: `text-lead`, `text-body`, `text-support`,
`title-item` (globals.css) — no ad-hoc 13–14px body copy.

Direction: the homepage must pass a **10-second client test**. A D2C founder or SME owner
understands what we build, for whom, and what to do next without clicking, waiting or decoding
anything. Rules for `/` (founder decision, December 2026; older `DEV2SCALE_*` reports describe
earlier versions):

- Plain English only. No technical vocabulary (triggers, queues, UTM, CRM upsert, n8n…). Wiring
  diagrams live on `/solutions` and the automation and AI service pages, behind an optional
  "How it’s wired (for technical teams)" control.
- One journey visual at most: the five steps in `home/ConnectedSystems`. No timelines elsewhere.
- Nothing auto-advances, loops or enters on scroll. Everything is visible without a click.
- No sideways-scrolling strips at any width; chips wrap.
- Budget: about 6,000px tall at 1440 and 8,000px at 390; no section over about 900px at 1440
  except Selected Work. The hero's three pillars stay inside the first screen on a phone.

Night hero, night "What we build" and night closing CTA; realistic, labelled product visuals
instead of icons. `Reveal`/`RevealGroup` are static layout wrappers. Routes with a night hero must be listed in `DARK_HERO_ROUTES` (Navbar). The
art-direction principles, composition inventory and quality checklist are in
`.claude/skills/premium-agency-design/SKILL.md`.

## Coding standards

- Check `components/ui` and `components/sections` before creating a component;
  extend with props rather than duplicating.
- Server components by default; `"use client"` only on interactive leaves.
- Content and business facts live in `src/data` / `src/config`, not JSX.
- Internal links via `next/link` (the `Button` component handles this).
- Every page exports `metadata` from `buildMetadata()` in `src/lib/seo.ts` and
  is listed in `src/app/sitemap.ts`.
- Strict TypeScript, no `any`. Prettier config in `.prettierrc`.
- Secrets only in server env vars; document every variable in `.env.example`.

## Skills — use them

Project skills live in `.claude/skills/`. Load the relevant one before work:

| Task | Skill |
| --- | --- |
| Any copy, naming, colour, claims | `dev2scale-brand`, `agency-copywriting` |
| Layout / visual work | `premium-agency-design` |
| CTAs, forms, page flow | `conversion-optimization` |
| Code in `src/` | `frontend-engineering` |
| Routes, metadata, schema | `seo-specialist` |
| After UI changes | `responsive-qa` |
| Client components, images, fonts, embeds | `performance-optimization` |
| Any animation, scroll or hover effect | `motion-system` |
| Work, metrics, demos | `case-study-integrity` |
| Before "done" / deploy / API / env | `production-readiness` |

## Definition of done

1. `npm run typecheck`, `npm run lint`, `npm run build` all pass.
2. Responsive check at 320 / 375 / 390 / 430 / 768 / 1024 / 1280 / 1440 / 1600 / 1920 for touched pages —
   no horizontal overflow, nav works, forms usable.
3. Keyboard and focus-visible check for new interactive UI; reduced motion honoured.
4. No dead links or placeholder content visible to visitors.
5. Important decisions recorded in `DEV2SCALE_IMPLEMENTATION_PLAN.md` or the QA
   report (`DEV2SCALE_FINAL_QA_REPORT.md`).

## Commands

```bash
npm run dev         # http://localhost:3000
npm run typecheck   # tsc --noEmit
npm run lint
npm run build && npm run start
```

Environment variables: see `.env.example`. The contact form posts to `/api/contact`.
With `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (or `CONTACT_WEBHOOK_URL`) set, it is
delivered and the visitor sees a success panel. Without them the API returns a
handoff flag and the form offers the pre-filled brief on WhatsApp or by email.
Never render a "form disabled" or "not switched on" notice.
