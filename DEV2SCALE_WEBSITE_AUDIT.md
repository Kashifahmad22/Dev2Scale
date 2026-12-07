# Dev2Scale Website Audit

Audit date: 2026-12-07 · Baseline commit: `0227439` (branch `main`)

This audit records the state of the repository **before** the transformation
described in `DEV2SCALE_IMPLEMENTATION_PLAN.md`. Severity: **P0** = broken or
misleading in production, **P1** = materially weakens conversion/trust/SEO,
**P2** = quality or maintainability.

---

## 1. Stack and structure

| Area | Finding |
| --- | --- |
| Framework | Next.js 14.2.5 (App Router), React 18.3, TypeScript strict, Tailwind 3.4, Framer Motion 11, Lucide React. No UI library. Sound choice — keep. |
| Scripts | `dev`, `build`, `start`, `lint` (next lint), `format` (prettier). No `typecheck` script. |
| Routes | `/`, `/about`, `/contact`, `/pricing`, `/process`, `/work`, `/services`, `/services/{websites,ecommerce,automation,ai-systems,performance-marketing}`, `/privacy`, `/terms`, `robots.txt`, `sitemap.xml`. |
| Missing routes | No `/solutions` (requested in nav), no custom 404, no `/api` route for enquiries, no favicon/icon, no OG image. |
| Content sources | **Two competing sources of truth.** `src/config/site.ts` (~1,000 lines) still holds the legacy "AI WhatsApp lead-conversion agency" landing page (USD offers, placeholder testimonials, illustrative outcomes, an unsourced HBR statistic). `src/content/agency.ts` holds the current Build/Automate/Grow model with INR pricing. |
| Components | 21 section components, 21 UI components. **14 section components and 3 UI components are unused** (Hero, HeroDiagram\*, Offers, Testimonials, TrustBar, Problem, HowItWorks, Solutions, ExampleOutcomes, Founder, Reliability, WhyDev2Scale, Integrations, FinalCTA, AnimatedCounter, TrustPanel, …). They import the legacy content and keep it alive. |
| Assets | `public/logos/*.svg` (third-party brand icons for the unused Integrations section). No brand favicon, no `og-image.png` even though metadata references it. |

## 2. P0 — broken or misleading

1. **The consultation form never delivers an enquiry.** `ConsultationForm.tsx`
   calls `preventDefault()` and flips a local `ready` flag. Nothing is sent. The
   button reads "Prepare My Enquiry" and the success state says "Your enquiry
   details are ready". A visitor can reasonably believe they have contacted the
   agency. Used on `/` and `/contact`.
2. **Broken Open Graph / Twitter image.** `layout.tsx` references
   `/og-image.png`, which does not exist → every social share renders without an
   image (404).
3. **Terms of Service contradict the business.** States "Pricing is presented in
   USD" and describes Dev2Scale as only building "automation systems for lead
   response". Actual pricing is INR and the business is Build/Automate/Grow.
4. **Privacy Policy describes processing that does not happen on this site**
   ("Where you interact with our automated WhatsApp systems, message content is
   processed…") and does not mention the enquiry form or its processors.
5. **Patna Fashion result is over-attributed.** The card labels "₹2L+ sales in 2
   days" as a "Verified business result from the campaign" and the summary says
   the campaign "generated" the sales. Attribution of all sales to advertising
   is not established in the repository.

## 3. P1 — conversion, trust, SEO

**Homepage**
- Hero headline ("We build the systems that help businesses grow") is generic;
  the hero visual is a vertical list of three cards — it does not *show*
  Build → Automate → Grow working together.
- No business-problem framing that a visitor recognises themselves in (four
  one-line cards only).
- Placeholder content is shipped as content: three "Your next growth story could
  be here" work cards, five empty client-logo slots ("Client logos will appear
  here"), four "walkthrough coming soon" Loom cards.
- Demo tab "Coach Lead Qualification" uses USD ("$20k/month"), `[Name]`
  template tokens, and claims "Built and deployed in 5–7 days" for every demo.
- No industries section, no founder section, no final CTA band — the page ends
  in the (non-functional) form.
- Pricing on the homepage is two full three-card SaaS-style grids; scope
  differences (one-time vs monthly vs ad spend vs custom) are not explained.

**Navigation**
- Nav lacks Contact and Solutions; CTA text "Let's Talk" with no context.
- Mobile drawer has no Escape handling, no body scroll lock, no focus return.
- Internal CTAs are rendered as `<a>` via `motion.a` (full page reloads instead
  of client-side navigation).

**Inner pages**
- Service pages are thin lists; `/services/automation` and
  `/services/ai-systems` overlap heavily. No FAQs, no demos, no use cases, no
  breadcrumbs, no internal links between related services.
- `/about` has no founder information and a generic "principles" list.
- `/work` shows one real item plus three placeholders.
- `/process` has six steps (spec asks for Discover → Strategize → Build →
  Launch → Optimize).

**SEO**
- Titles are hard-coded per page with no template; no canonical URLs; OG data
  is only set on the root layout so every page shares the homepage OG title.
- `sitemap.xml` lists 3 URLs (home, privacy, terms) — 12 indexable routes are
  missing.
- Only Organization JSON-LD; no Service, BreadcrumbList or FAQPage schema.
- `locale: "en_US"` while the primary market is India.
- No favicon / app icon.

## 4. P2 — quality and maintainability

- Design tokens duplicated between `globals.css` and `tailwind.config.ts`, some
  CSS variables unused.
- The cyan→indigo gradient is used on primary buttons, the logo and the progress
  bar — reads as a generic SaaS template, conflicts with the requested
  editorial direction.
- `SectionHeading` always centres a pill badge above an h2 — every section looks
  the same.
- Many cards with identical radius/border treatment; repetitive three-column
  grids throughout.
- Footer uses `<a>` for internal links.
- README describes the legacy WhatsApp-agency site (USD offers, 15 FAQs,
  testimonial toggles) — out of date.
- No `.env.example`, no documented environment variables.
- `tsconfig.tsbuildinfo` present locally (ignored by git — fine).

## 5. What works and should be preserved

- Stack, folder conventions (`components/{layout,ui,sections}`, `config`,
  `content`, `lib`), the `cn()` helper and the shared Framer Motion variants with
  reduced-motion handling (`getMotionProps`).
- The **honesty model** in `content/agency.ts` (verified flags, no invented
  clients) — extend it rather than replace it.
- INR package pricing, payment terms and exclusions in `content/agency.ts` —
  these are the business's stated prices; keep them verbatim.
- Real contact channels in `siteConfig.contact` (email, phone, Calendly,
  WhatsApp) and social links (LinkedIn, Instagram).
- The one real Loom walkthrough (lead-qualification bot).
- `robots.ts` / `sitemap.ts` route handlers, `LegalShell` pattern.

## 6. Content gaps that only the business can fill

These are **not** invented anywhere in the rebuild. They are left as clearly
marked, empty-by-default config fields that render nothing until filled:

- Founder name, photo and a short first-person bio.
- Patna Fashion: what exactly was run (platform, budget, creative), the period,
  and how the ₹2L+ figure was measured. Currently presented only as
  "client-reported".
- Any additional real projects, client permission for logos, and testimonials.
- Email delivery credentials (Resend API key or a webhook into n8n/CRM).
