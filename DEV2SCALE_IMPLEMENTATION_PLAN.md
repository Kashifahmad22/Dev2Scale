# Dev2Scale Implementation Plan

Companion to `DEV2SCALE_WEBSITE_AUDIT.md`. Decisions recorded here are binding
for the rebuild; deviations are noted in `DEV2SCALE_FINAL_QA_REPORT.md`.

## Guiding decisions

| Decision | Choice | Why |
| --- | --- | --- |
| Stack | Keep Next.js 14 / React 18 / TS / Tailwind / Framer Motion / Lucide. **No new runtime dependencies.** | Works; brief asks to preserve it. Email delivery uses `fetch` against the Resend REST API, OG images use the built-in `next/og`. |
| Content model | One content layer under `src/content/` (agency, services, home, demos) + slim `src/config/site.ts` (identity, contact, nav, footer). Legacy landing-page content deleted. | Removes the two-sources-of-truth problem and the dead USD/placeholder copy. |
| Dead components | Delete the 17 unused legacy components (recoverable from git history). | They only exist to render content that contradicts the current business. |
| Typography | Display: **Bricolage Grotesque** (variable). Editorial accent: **Instrument Serif** italic, used sparingly. Body: **Inter**. Labels: **JetBrains Mono**. All via `next/font`. | Distinctive but legible; avoids the generic "Jakarta + gradient" SaaS look. |
| Palette | Warm white `#FAF8F4`, paper `#F3F0E9`, ink navy `#0B1533`, royal blue `#2346D8`, restrained cyan `#08788C`, night band `#0A1128`. | Matches the brief: warm editorial light theme, navy type, royal-blue primary, restrained cyan. |
| Pillar coding | Build = royal blue, Automate = cyan, Grow = ink navy. Used for small markers only, never full-bleed gradients. | Gives each pillar identity without colour noise. |
| Forms | `POST /api/contact` (server). Channels: Resend email and/or a generic webhook (n8n, CRM). Form is **disabled with an honest notice** when neither is configured. | Never show success unless a channel accepted the enquiry. |
| Spam | Honeypot + minimum fill time + per-instance rate limit + strict length/format validation. | No third-party captcha dependency; documented limits. |
| WhatsApp | Rendered only when `siteConfig.contact.whatsapp` is a valid `wa.me` URL. | Brief requirement. |
| Proof | Patna Fashion presented as *client-reported sales during the campaign window*, with an attribution note. No other outcomes, logos or testimonials. | Case-study integrity. |
| Demos | Four interactive, client-side demonstrations, each labelled "Demonstration · illustrative data". | Shows capability without implying a live client system. |
| Founder | Config fields default to empty; section renders founder-led working model without a name until real details are added. | No invented biography. |
| Prices | Existing INR figures retained verbatim. No new prices. AI/automation stays "Custom scope". | Business accuracy. |

## Phases

1. **Understand** — audit (done), plan (this file).
2. **Claude Code setup** — `.claude/skills/*/SKILL.md` ×10, root `CLAUDE.md`.
3. **Design system** — Tailwind tokens + CSS variables, fonts, `Container`,
   `Section`, `SectionHeading` (editorial, indexed), `Button` (Link-aware),
   `Eyebrow`, `Reveal`, `Accordion`, `Breadcrumbs`, `JsonLd`, `PageHero`.
4. **Homepage** — Hero with animated Build→Automate→Grow system composition;
   capability strip; problems; three pillars; services index; interactive demos;
   selected work; industries; process; pricing overview; founder; FAQ; final CTA.
5. **Inner pages** — `ServicePage` template driven by `content/services.ts` with
   a per-service signature block (packages, demo, case study, funnel); rebuilt
   Services index, new Solutions page, Work, About, Pricing, Process, Contact,
   rewritten Privacy and Terms, custom 404.
6. **Functionality** — Navbar (Escape, scroll lock, active state, focus),
   contact API + form states, WhatsApp gating, no dead links.
7. **SEO & performance** — `lib/seo.ts` metadata builder (canonical, OG,
   Twitter, `en_IN`), dynamic OG image, `icon.svg`, full sitemap, JSON-LD
   (ProfessionalService, Service, BreadcrumbList, FAQPage only where FAQs are
   visible). Server components by default; client islands only for motion and
   interactivity.
8. **QA** — `tsc --noEmit`, `next lint`, `next build`; headless-browser
   screenshots at 375/390/768/1024/1440/1920 for key routes; overflow and
   console checks; API validation tests with curl.
9. **Report** — `DEV2SCALE_FINAL_QA_REPORT.md`, README refresh, `.env.example`.

## File map (target)

```
src/
  app/
    api/contact/route.ts        enquiry endpoint
    (pages…)                    all existing routes + /solutions + not-found
    icon.svg, opengraph-image.tsx
  components/
    layout/   Navbar, Footer, LegalShell, PageHero
    ui/       Button, Container, Section, SectionHeading, Reveal, Accordion,
              Breadcrumbs, JsonLd, Logo, PricingCard, CaseStudyFeature
    sections/ home/*, demos/*, ContactForm, FAQSection, FinalCTA, …
  content/    agency.ts, home.ts, services.ts, demos.ts
  config/     site.ts
  lib/        seo.ts, schema.ts, contact.ts, animations.ts, utils.ts
```

## Connected-systems refactor (December 2026)

Founder decisions that override earlier plans and the external audit:

- **No public service pricing.** `/pricing` is removed and redirects to
  `/contact`. Engagement is described by three unpriced models. Case-study
  figures stay because they are evidence.
- **Audience:** emerging D2C brands, growing SMEs, ambitious scaling businesses.
- **Logo and wordmark unchanged.**
- **Enquiry form never looks switched off.** With no provider configured the API
  returns `fallback: "handoff"` and the form hands the typed brief to WhatsApp or
  email.

Implementation notes:

- `src/content` was renamed `src/data`. Optional proof (quotes, client logos,
  founder photo, Loom links) is typed data; empty data renders nothing, except the
  founder card, which has a designed neutral state.
- Decision callouts on case studies show an "Alternative" column. These are the
  obvious other route, written from the recorded decision. They are not a record
  of a formal options review; the founder should confirm or edit them in
  `src/data/work.ts`.
- Diagrams are labelled "Typical architecture", "As built" or "Prototype". The
  Patna Fashion call diagram is captioned as a general pattern because the real
  agent's capabilities are still unconfirmed.
- The reported "Application error" could not be reproduced. The hardening is
  `global-error.tsx` plus guards for missing browser APIs.
- Older `DEV2SCALE_*` reports describe the site before this refactor.

## Homepage clarity refactor (December 2026)

A live review found the homepage failed a 10-second client test: repeated timelines, jargon,
auto-advancing players and sideways-scrolling chips. Decisions:

- `/` follows the rules listed under Direction in `CLAUDE.md`. The JourneyLine motif, the
  auto-playing stage player and the Business View / System Architecture toggle are gone from it.
- Wiring diagrams stay on `/solutions` (a switch on each demo) and on the automation and AI service
  pages (a closed disclosure), labelled "How it’s wired (for technical teams)".
- `framer-motion` was removed. Nothing left needed it, and it was loaded on every page. The small
  mono and serif fonts are no longer preloaded.
- Case-study galleries mount only the selected screenshot, so no hidden tab holds an unloaded image.
- `/services/ai-systems` answers Speed, Guardrails and Handover in words. No response-time figure is
  given because none has been measured.

## Dark-first redesign with a WebGL hero (December 2026)

Founder brief: a dark-first site built strictly on the logo's two colours, sharp geometry, a 3D mark,
and a scroll-driven process. Decisions:

- **Dependencies added:** `three`, `@react-three/fiber`, `@react-three/drei` (hero sculpture) and
  `framer-motion` (process arc). All load on demand after the page, on capable desktops only.
- **3D runs from 1024px up**, not 768px. Tablets have weaker GPUs and the poster looks the same at
  that size. The poster is the first paint everywhere.
- **Buttons on ember use obsidian text.** White on `#FA5A1E` is about 3.2:1 and fails AA.
- **Cyan was retired.** Automate is now a lighter electric blue.
- **Five service links, five cards.** The brief said four cards but listed five service pages.
- The outlined headline word uses its own 11 KB font cut with merged contours; the stock files show
  overlapping strokes when outlined.
- Process steps 2 and 4 are now "Map & Design" and "Launch & Handover" on every page.
- The Resend, founder-photo and testimonial slots are unchanged and still need real content.

## Site-wide 3D world (22 December 2026)

Founder feedback on the previous release: the 3D logo in the hero was not what was asked for; the
whole website should be a Three.js experience. Decisions:

- One persistent React Three Fiber scene in the root layout replaces the hero-only canvas. The page
  describes its scenes in markup (`data-gl`), the world reads the page and blends between them.
- Canvas between section backgrounds and content, so text stays selectable, indexable HTML.
- Service-page illustrations moved below the hero to give each service its own 3D scene.
- Homepage "Selected work" is now dark, so the screenshot drum reads as lit.
- Phones get the 3D too, loaded on the first scroll or tap to protect the first paint.
- Rejected: scroll-jacked "fly-through" navigation and text rendered inside WebGL (accessibility,
  SEO, phones).

## Hero-only 3D and single-frame cards (22 December 2026)

Founder feedback after live testing: the site-wide world lagged on scroll and felt detached, the logo
broke apart oddly between sections, and showcase cards were boxes inside boxes. Decisions:

- The site-wide world above is **removed**. One canvas remains, in the homepage hero, from 768px up.
  It fades out over the first 60% of the hero's scroll and then stops rendering.
- The five logo pieces move at most 10% apart, in depth, and always read as the mark.
- The header has no backdrop blur. It is 98% opaque, not 95%: at 95% dark headings showed through
  on the light pages.
- Every demo, mock and screenshot uses one hairline frame with flush media. Phone bezels, chat bubbles,
  floating overlapping cards and beige mock art are gone. Rules: `premium-agency-design` skill.
- `Selected Work` and `/work` show both Patna Fashion creatives side by side, cropped by the card, not
  one creative on a dark slab.

## One dark theme, shorter homepage (December 2026)

- **One theme.** Light tokens, `.theme-dark` / `.theme-light` and all `tone` props are gone. Two dark
  grounds alternate by CSS, so a new section cannot break the pattern.
- **Hero 3D on every device with WebGL.** The earlier limits (768px, data saver, hardware GPU) hid it
  from too many visitors. Instead, resolution steps down when frames run slow.
- **Motion.** Entrances use CSS view timelines: no JavaScript, compositor only.
- **Homepage.** Under 5,800px at 1440×900. The arc is 168vh (was 330vh). Engagement models stay on
  `/process`; the trust points moved to `/about`; the service row was removed.
- **PSH ads accordion** mounts its table and screenshot on first open (`ui/Disclosure`).
