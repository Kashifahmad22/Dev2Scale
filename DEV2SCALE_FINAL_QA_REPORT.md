# Dev2Scale — Final QA Report

Date: 7 December 2026 · Next.js 14.2.5 production build, served locally.

Related documents: [DEV2SCALE_WEBSITE_AUDIT.md](DEV2SCALE_WEBSITE_AUDIT.md) (the
starting state) and [DEV2SCALE_IMPLEMENTATION_PLAN.md](DEV2SCALE_IMPLEMENTATION_PLAN.md)
(decisions).

## Update, 24 December 2026: recorded voice agent demo

The scripted dental call and the clinic prototype page were replaced by a recorded Hindi demo call for real
estate, on the homepage, `/solutions`, `/services/ai-systems`, `/work` and the new `/work/real-estate-voice-agent`
(the old address redirects there). Films are self-hosted and load only on play. No client use or results are claimed.

## 1. Summary

The site has been rebuilt from a single-offer WhatsApp-automation landing page
into an agency site organised around **Build → Automate → Grow**. It has 15
routes, a server-side enquiry pipeline, and complete SEO plumbing.

Typecheck, lint and build pass. Across 16 paths at 6 widths there is no
horizontal overflow and there are no console errors.

The site is **ready to deploy** once delivery credentials are set (section 9).
Several business facts are still deliberately blank and are listed in
section 8.

## 2. What changed

| Area | Before | After |
| --- | --- | --- |
| Positioning | AI WhatsApp automation agency | Digital growth & automation partner — Build, Automate, Grow |
| Pages | Home, a few service pages, about, pricing, work, contact, legal | Home; services index + 5 distinct service pages; solutions (demos); work; about; pricing; process; contact; privacy; terms; 404 |
| Contact form | Showed "success" without sending anything | Server route with validation, spam controls and real delivery (Resend and/or webhook). Success is shown only after delivery. When not configured, an honest notice appears |
| Case study | ₹2L+ result presented as caused by ads | Labelled *client-reported*, with the caveat "attribution not isolated" |
| Terms | Mentioned USD pricing | INR, matching `agency.ts`; dated December 2026 |
| Privacy | Described processing that did not exist | Describes what the form actually does |
| SEO | 3-URL sitemap, missing OG image | All routes in sitemap; canonical URLs; generated OG image; JSON-LD (ProfessionalService, WebSite, Service, BreadcrumbList, FAQPage); robots disallows `/api/` |
| Design | Generic dark SaaS style | Editorial warm-white system (section 4) |
| Code | About 30 unused legacy components and logo SVGs | Removed. Content lives in typed `src/content/*`; identity lives in `src/config/site.ts` |
| Security | Default headers | nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy; `poweredByHeader` off; no secrets in client code |

## 3. Skills created (`.claude/skills/`)

`dev2scale-brand`, `premium-agency-design`, `conversion-optimization`,
`frontend-engineering`, `seo-specialist`, `responsive-qa`,
`performance-optimization`, `agency-copywriting`, `case-study-integrity`,
`production-readiness`.

There is also a root `CLAUDE.md` that maps tasks to skills and defines "done".
Skills are discovered when a new Claude Code session starts.

## 4. Design system

- **Colours:**
  - `canvas` #FAF8F4 and `paper` #F3F0E9 are the backgrounds.
  - `night` #0A1128 is used for dark bands.
  - `ink` #0B1533 is the text colour.
  - `accent` #2346D8 marks Build; `signal` #08788C marks Automate; ink marks Grow.
  - `signal` was darkened from #0B8FA6 to pass AA contrast on small text.
- **Type:** Bricolage Grotesque for display, Instrument Serif italic for one
  accent phrase per heading, Inter for body text and JetBrains Mono for labels.
  All fonts are self-hosted through `next/font`.
- **Layout primitives:** `Container` (77.5rem), `Section` (canvas, paper or
  night tone) and `SectionHeading` (indexed). The layout uses hairline rules
  rather than boxed cards.
- **Motion:** `Reveal` with shared variants in `lib/animations.ts`. All motion is
  disabled when `prefers-reduced-motion` is set.

## 5. Pages and features

- **Homepage, in brief order:** nav, hero (animated system illustration labelled
  "Illustration"), credibility, problems, three pillars, services, interactive
  demos, work, industries, process, pricing, founder note, FAQ, final CTA,
  footer.
- **Service pages:** each has its own hero, problem, deliverables, use cases,
  approach, feature block, FAQs (with FAQ schema) and related services.
- **Interactive demos:** an AI receptionist, WhatsApp lead qualification,
  follow-up sequence and CRM pipeline. Each one is fictional and labelled
  "Demonstration".
  - The Loom walkthrough loads only when clicked.
- **Pricing:** all figures come verbatim from `agency.ts`. Four fee types are
  explained separately: one-time, monthly management, ad spend and custom quote.
- **Navigation:**
  - Keyboard-accessible Services dropdown that closes on Escape.
  - Mobile sheet with focus handling and scroll lock.
  - Skip link and `aria-current` on the active page.
- **WhatsApp:** links render only when a valid number is configured
  (`getWhatsAppUrl` returns null otherwise).

## 6. Bugs found and fixed during QA

| Bug | Fix |
| --- | --- |
| OG image failed to prerender on Windows ("Invalid URL" in `@vercel/og`) | Moved the route to the edge runtime |
| "Automate smarter." wrapped badly at desktop widths | Retuned the `display-xl` clamp; raised the mobile minimum |
| `bg-line` class did not exist on pricing | Replaced with a token class |
| Accordion used an `inert` workaround | Switched to `aria-hidden` plus a CSS grid-rows animation |
| Chevron inside the select did not render | Replaced it with an icon component |
| TS and ESLint errors in `PageHero` and `Button` | Fixed without suppressing rules |
| Absolute or unverifiable copy ("never misses a customer", "projects we can't publish", "pay for themselves" and others) | Rewritten to claims we can stand behind |

## 7. Tests and results

| Check | Result |
| --- | --- |
| `npm run typecheck` | Pass |
| `npm run lint` | Pass (no warnings) |
| `npm run build` | Pass. 21 routes; homepage first-load JS 152 kB (previously 142 kB); service pages 145 kB; legal pages 94 kB |
| Overflow, console and h1 sweep | 16 paths × 375/390/768/1024/1440/1920: no horizontal overflow, no console errors. Each real route has exactly one h1; unknown paths return 404 |
| Visual review | Home at every width; service pages, pricing, contact, work and 404 at mobile and desktop; tablet (768) homepage |
| `/api/contact` (curl) | Wrong content type → 415; oversize body → 413; bad JSON → 400; honeypot filled → silent 200; submitted too fast → 422; rate limited → 429; invalid fields → 400 with field errors; unconfigured → 503; delivery failure → 502; GET → 405 |
| Form in the browser (local webhook) | Inline errors move focus to the first invalid field. Success appears only after the webhook replies 200; the payload and Bearer secret were received. On failure, an alert shows, input is kept and no success appears |
| Reveal content | No element stays hidden after scrolling at a normal speed |
| Security headers | Present on all responses |

## 8. Remaining issues and open items

**These need a decision or information from the business.** They were left
empty on purpose rather than invented.

1. **Founder details.** The name, photo and bio in `siteConfig.founder` are
   empty, so the founder section shows principles only.
2. **Patna Fashion specifics.** The campaign dates, the budget, which channels
   ran, and whether sales can be attributed are all unknown. Until they are
   supplied, the case study shows only the client-reported figure and its
   caveat.
3. **Delivery credentials.** The form is off in production until the variables
   in section 9 are set.
4. **Typical project timelines** are not published, because they are not on
   record.
5. **Two homepage commitments to confirm:**
   - "You own what we build": domains, ad accounts, code and workflow tools are
     in the client's name.
   - The tools list ("tools we use in client work").
6. **Legal review.** Privacy and Terms were rewritten to match reality but have
   not been reviewed by a lawyer.
7. **Social and booking links** (LinkedIn, Instagram, Calendly) are taken from
   the previous site and were not re-verified.

**Technical limitations (acceptable for launch):**

- The rate limit is in memory and per server instance. On serverless hosting it
  resets between cold starts. If spam becomes a problem, add a shared store
  such as Upstash, or Cloudflare Turnstile.
- Content wrapped in `Reveal` starts hidden until JavaScript runs. With
  JavaScript disabled, reveal sections stay invisible. Server-rendered HTML
  still contains the text for crawlers.
- The OG image uses the edge runtime, so that route is not statically generated.
- Homepage JS grew by about 10 kB because of the interactive demos.

## 9. Required environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical origin for metadata, sitemap and OG image |
| `RESEND_API_KEY` | One delivery channel is required | Resend API key for email delivery |
| `CONTACT_TO_EMAIL` | Required with Resend | Inbox that receives enquiries |
| `CONTACT_FROM_EMAIL` | Recommended | Sender on a domain verified in Resend |
| `CONTACT_WEBHOOK_URL` | Alternative or extra channel | HTTPS endpoint (n8n, Make, Zapier, CRM) |
| `CONTACT_WEBHOOK_SECRET` | Optional | Sent as `Authorization: Bearer …` |

Every variable is documented in `.env.example`. None is exposed to the client
except `NEXT_PUBLIC_SITE_URL`.

## 10. Deployment

1. Push the branch and import it into Vercel, or any Node 18.17+ host, using
   the Next.js preset.
2. Set the variables in section 9 for the production environment.
3. In Resend, verify the sending domain so that `CONTACT_FROM_EMAIL` delivers.
4. Deploy, then:
   - submit a real test enquiry and confirm it arrives;
   - open `/sitemap.xml`, `/robots.txt` and `/opengraph-image`;
   - run the URL through a social-card preview tool.
5. Submit the sitemap in Google Search Console.
6. Work through the open items in section 8 as the information becomes
   available. Each one is a config or content field; no code changes are
   needed.
