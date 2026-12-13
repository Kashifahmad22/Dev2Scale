# CLAUDE.md — Dev2Scale website

Instructions for Claude Code (and humans) working in this repository.

## The business

Dev2Scale is a digital growth and automation partner for small and medium-sized
businesses, primarily in India (prices in ₹), also serving international clients.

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
call it ROAS. Portfolio facts live in `src/content/work.ts`. If content needs a fact we do
not have, leave the config field empty (the UI renders nothing) and list it in the
QA report. Demos must be labelled as demonstrations. Prices come only from
`src/content/agency.ts`; new prices must be labelled "proposed" and approved by
the user. See `.claude/skills/case-study-integrity/SKILL.md`.

## Stack

Next.js 14.2 (App Router) · React 18 · TypeScript (strict) · Tailwind CSS 3.4 ·
Framer Motion 11 · Lucide React. No UI kit, no form library, no CSS-in-JS.
Do not add dependencies without a documented reason.

```
src/app/            routes (server components), api/contact, sitemap, robots,
                    icon.svg, opengraph-image, not-found, error
src/components/
  layout/           Navbar, Footer, PageHero, LegalShell
  ui/               Button, Container, Section, SectionHeading, Reveal, Accordion,
                    Breadcrumbs, JsonLd, Logo, PricingCard, DeviceFrame (Browser/Phone
                    frames, EvidenceShot, StatusTag) …
  sections/         home/*, demos/*, work/* (ScreenWalkthrough, CallReplay,
                    JourneyStrip), ContactForm, FAQSection, FinalCTA, ClientFeedback,
                    ServicePage …
  motion/           motion kit: ScrollProgress, StoryRail, TextReveal, Marquee,
                    Spotlight, Parallax, CountUp (see motion-system skill)
  visuals/          JourneyLine (homepage motif) + product illustrations with fictional
                    businesses: EnquiryJourney, WebsiteMock, StoreMock, WorkflowCanvas,
                    CallConsole, CampaignBoard
src/content/        agency.ts (packages, work, process, terms), home.ts,
                    services.ts, demos.ts, work.ts (portfolio + case studies),
                    testimonials.ts (permission-gated) — typed data, no JSX
src/config/site.ts  identity, contact channels, nav, footer
src/lib/            seo.ts, schema.ts, contact.ts, animations.ts, utils.ts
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
| `ink` / `ink-soft` / `ink-muted` | `#0B1533` / `#434C69` / `#5F6782` | text |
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

Direction (see `DEV2SCALE_DESIGN_DIRECTION.md`): the site is a **conversion machine** —
"one enquiry, followed end to end". The homepage is **one story** —
Understand → Recognise → Envision → Trust → Act (`DEV2SCALE_STORYBOARD.md`) — carried by
one motif, the customer journey line (`visuals/JourneyLine`): leaking in the hero, inspected
in `home/Gaps` (follows hover/swipe), closed as a short narrated player in `home/ConversionMachine`, chosen in the final CTA's
`home/GapPicker`. Dark-led home (night hero, night connected journey, night demos, night closing CTA);
poster-scale type; realistic, labelled product visuals instead of icons or skeleton
bars; motion only where it narrates a sequence, always with a reduced-motion final
state. Motion is opt-in: `Reveal`/`RevealGroup` render static unless given `enter`, and
each homepage section uses at most one motion verb (vocabulary and per-section map in
`DEV2SCALE_DESIGN_SYSTEM.md`) — no two consecutive sections share an ambient one. Routes with a night hero must be listed in `DARK_HERO_ROUTES` (Navbar). The
art-direction principles, composition inventory and quality checklist are in
`.claude/skills/premium-agency-design/SKILL.md`.

## Coding standards

- Check `components/ui` and `components/sections` before creating a component;
  extend with props rather than duplicating.
- Server components by default; `"use client"` only on interactive leaves.
- Content and business facts live in `src/content` / `src/config`, not JSX.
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
| CTAs, forms, page flow, pricing | `conversion-optimization` |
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

Environment variables: see `.env.example`. The contact form hands enquiries off to
WhatsApp (click-to-chat with the enquiry pre-typed; the visitor taps Send) using
`siteConfig.contact.whatsapp`. `RESEND_API_KEY` + `CONTACT_TO_EMAIL` or
`CONTACT_WEBHOOK_URL` are optional and receive a background copy. With no WhatsApp
number and no channel, the form is disabled with an honest notice.
