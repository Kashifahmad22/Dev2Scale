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
Lucide React. The site is a Three.js experience: one persistent scene (`components/world`, with
`three` + `@react-three/fiber` + `@react-three/drei`) runs behind every page and loads on demand.
`framer-motion` drives the homepage process arc only, also on demand. Never import either from a
component that is in the first load. No UI kit, no form library,
no CSS-in-JS. Do not add dependencies without a documented reason.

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
  world/            the site-wide 3D scene: WorldLoader (when), World (render loop), scenes.ts
                    (choreography), glass.ts (logo pieces), Gallery, WorldSlot (room on a page)
  motion/           ScrollProgress (see motion-system skill)
  visuals/          MarkPoster (the logo as lit glass in SVG, the 3D fallback) and product
                    illustrations with fictional businesses: EnquiryJourney, WebsiteMock,
                    StoreMock, WorkflowCanvas, CallConsole, CampaignBoard
src/data/           agency.ts (engagement models, work, process, terms), home.ts,
                    founder.ts (portrait + bio), systems.ts (diagrams), media.ts
                    (Loom links, client logos, before/after), ownership.ts,
                    services.ts, demos.ts, work.ts (portfolio + case studies),
                    testimonials.ts (permission-gated) — typed data, no JSX
src/config/site.ts  identity, contact channels, nav, footer
src/lib/            seo.ts, schema.ts, contact.ts, utils.ts
```

## Design system

"Obsidian and cool white, lit by the logo" (founder decision, December 2026). About 90% neutral;
colour comes only from the logo and carries meaning everywhere:

- **Ember** (`#FFA81F → #FA5A1E`): the spark, leaks and problems, attention, the active step.
- **Electric blue** (`#1C93FF → #0757F2`): engineered systems, automation, clarity, results.

Surface and text tokens are CSS variables in `src/app/globals.css`, read by `tailwind.config.ts`.
Wrap a block in `theme-dark` (or `theme-light` inside it) and `bg-card`, `text-ink`, `border-line`
and the rest flip. Use token classes, never raw hex in components (mock UI excepted).

| Token | Light / dark | Use |
| --- | --- | --- |
| `canvas` / `paper` / `card` | `#F6F8FC` `#EDF1F8` `#FFFFFF` / `#070B18` `#111A30` `#0D1426` | themed surfaces |
| `ink` / `ink-soft` / `ink-muted` | `#070D1F` `#3B475C` `#475569` / `#F8FAFC` `#CBD5E1` `#94A3B8` | themed text |
| `void` / `night` / `night-soft` | `#03050C` / `#070B18` / `#0D1426` | fixed dark bands: heroes, contact, footer / alternates / cards |
| `obsidian` | `#070D1F` | text on white or ember, whatever the theme |
| `accent` (`-bright`) | `#0757F2` (`#1C93FF` on dark) | actions, **Build** |
| `signal` (`-bright`) | `#0A66C2` (`#6DB8FF` on dark) | **Automate**, a lighter step of the same blue |
| `ember` (`-bright`) | `#B93C0A` text on light (`#FA5A1E` fills, dark) | **Grow**, problems, attention |
| `brand-amber/orange/sky/blue` | logo stops | gradients, markers, glass |

White text on ember fails contrast: buttons on ember use `text-obsidian`. No cyan, beige or purple.

Logo: `ui/Logo` — vector mark + `font-brand` Montserrat wordmark. Never redraw or recolour it (only
`dev` switches between ink and white). `lib/mark.ts` holds the same five polygons for the 3D hero.

Type: Inter Tight for everything you read (400–800; headings tracked −0.025 to −0.045em), JetBrains
Mono for `.label` eyebrows, indices and micro-labels (12px minimum, uppercase, 0.08–0.12em).
Headings are two-tone: second clause `text-ink-muted` (dark: `text-white/65`). Reading scale:
`text-lead`, `text-body`, `text-support`, `title-item`.

Geometry: 2–6px radii (the `rounded-*` scale is remapped), 1px hairlines, faint architectural grid.
`rounded-full` is for primary buttons and dots only; chips, tags and secondary buttons are square-cut.

Layout: `Container` (max 77.5rem), `Section` (`tone="canvas|paper|night|void"`), `SectionHeading`,
`PageHero` (night by default). Every page opens on a dark hero; the header is always dark. A new
page with a light top must be added to `overLight` in `Navbar`.

### The homepage

It must pass a **10-second client test**: a D2C founder or SME owner understands what we build, for
whom and what to do next without clicking, waiting or decoding anything.

- Plain English only. No technical vocabulary (triggers, queues, UTM, CRM upsert, n8n…). Wiring
  diagrams live on `/solutions` and the automation and AI service pages, behind "How it’s wired (for
  technical teams)".
- Seven sections: `Hero`, `BeforeAfter`, `OneSystem`, `SelectedWork`, `DemoTeaser`, `ArcDial`,
  `ContactFinale`. One process visual (the arc). No other timelines.
- Nothing auto-advances and content never waits for motion. Ambient light on the wires and bridges is
  decoration; scroll drives the arc.
- No sideways-scrolling strips at any width; chips wrap.
- The hero's three pillars stay inside the first screen on phones and low laptop windows (`short:`
  and `squat:` variants).

### The 3D world

One fixed canvas sits above section backgrounds and below content. Sections must not create a
stacking context; content goes in `Container` (`z-[2]`). A section names its scene with
`<Section scene="…">` or holds a `<WorldSlot scene="…">`; unnamed ones get an ambient scene. Every
page needs a slot or scene in its hero (`PageHero scene`). Text is always HTML, never in the canvas.

Motion and WebGL rules: `.claude/skills/motion-system/SKILL.md`. Composition principles:
`.claude/skills/premium-agency-design/SKILL.md`. Older `DEV2SCALE_*` reports describe earlier versions.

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
