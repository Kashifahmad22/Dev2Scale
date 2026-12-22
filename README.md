# Dev2Scale — website

Marketing site for **Dev2Scale**, a digital growth and automation partner for
small and medium-sized businesses. The site is organised around
**Build → Automate → Grow**: websites and eCommerce, business automation and AI
systems, and performance marketing.

Built with Next.js 14 (App Router), React 18, TypeScript (strict), Tailwind CSS,
Framer Motion and Lucide icons. There is no UI kit and no form library.

Contributor and AI-assistant rules are in [CLAUDE.md](CLAUDE.md). Read it before
changing content. In particular, nothing on the site may be fabricated.

## Quick start

```bash
npm install
cp .env.example .env.local   # optional: lets the enquiry form deliver messages
npm run dev                  # http://localhost:3000
```

Requires Node.js 18.17 or later.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint (next/core-web-vitals) |
| `npm run build` / `npm run start` | Production build and serve |
| `npm run format` | Prettier over `src/**` |

## Where things live

| Change | File |
| --- | --- |
| Company identity, contact channels, nav, footer | `src/config/site.ts` |
| Engagement models, process, terms | `src/data/agency.ts` |
| Homepage copy, FAQs, industries | `src/data/home.ts` |
| Case studies and the work index | `src/data/work.ts` |
| Founder name, photo and bio | `src/data/founder.ts` |
| Loom links, client logos | `src/data/media.ts` |
| Client quotes (permission-gated) | `src/data/testimonials.ts` |
| System diagrams | `src/data/systems.ts` |
| Service pages (one entry per service) | `src/data/services.ts` |
| Interactive demo scripts (fictional, labelled) | `src/data/demos.ts` |
| Design tokens | `tailwind.config.ts` and `src/app/globals.css` |
| Metadata and structured data helpers | `src/lib/seo.ts`, `src/lib/schema.ts` |
| Enquiry validation and delivery | `src/lib/enquiry.ts`, `src/lib/contact-delivery.ts`, `src/app/api/contact/route.ts` |

When a fact is unknown (for example the founder's name or photo), leave its
field empty. The UI then omits it or shows a designed neutral state (the founder card).

## Routes

`/`, `/services`, `/services/websites`, `/services/ecommerce`,
`/services/automation`, `/services/ai-systems`,
`/services/performance-marketing`, `/solutions`, `/work`, `/about`,
`/process`, `/contact`, `/privacy`, `/terms`, a custom 404 page,
`/sitemap.xml`, `/robots.txt` and a generated Open Graph image.
`/pricing` and `/case-studies` redirect permanently.

## Enquiry form

The form posts to `/api/contact`. The server validates the input, applies spam
controls (a honeypot field, a minimum fill time, a per-instance rate limit and
a body size limit) and then delivers the message:

- by **email through Resend** if `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set;
- and/or by **webhook** (n8n, Make, Zapier, a CRM) if `CONTACT_WEBHOOK_URL` is
  set. The URL must use HTTPS in production. If `CONTACT_WEBHOOK_SECRET` is set,
  it is sent as a Bearer token.

The visitor sees a success message only after at least one channel accepts the
message. If nothing is configured, the form offers the same brief, pre-filled, on
WhatsApp or by email. Adding `RESEND_API_KEY` later needs no code change. All
variables are documented in
[.env.example](.env.example).

## Deploying (Vercel or any Node host)

1. Set `NEXT_PUBLIC_SITE_URL` to the production origin. Canonical URLs, the
   sitemap and Open Graph tags are built from it.
2. Set the delivery variables above. Send a test enquiry, and confirm it
   arrives before you announce the form.
3. Build with `npm run build` and serve with `npm run start`, or use the
   platform's Next.js preset.

The full QA results and the list of open items are in
[DEV2SCALE_FINAL_QA_REPORT.md](DEV2SCALE_FINAL_QA_REPORT.md).
