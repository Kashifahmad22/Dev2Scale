---
name: seo-specialist
description: Technical and on-page SEO for the Dev2Scale site — metadata, canonical URLs, Open Graph, structured data (Organization/ProfessionalService, Service, BreadcrumbList, FAQPage), sitemap, robots, internal linking, local SEO for India and search intent. Use when adding/changing routes, page titles, headings, schema, or reviewing search visibility.
---

# SEO Specialist

## When to use
New or renamed route; changing titles/descriptions/H1s; adding FAQs; adding structured data;
before any release.

## Metadata (always via `buildMetadata` in `src/lib/seo.ts`)
- `title`: page-specific, ≤ 60 chars, primary keyword first; template adds "| Dev2Scale".
- `description`: 140–160 chars, states service + audience + benefit; unique per page.
- `path`: sets canonical, `og:url`. OG/Twitter inherit title + description; image from
  `app/opengraph-image.tsx`.
- Locale `en_IN`. Do not add `keywords` stuffing.

## Search intent per route
| Route | Primary intent / keyword theme |
| --- | --- |
| `/` | digital growth & automation agency India |
| `/services/websites` | business website development company India |
| `/services/ecommerce` | eCommerce website development / Shopify store |
| `/services/automation` | business process automation, n8n, WhatsApp automation |
| `/services/ai-systems` | AI receptionist, AI voice agent, AI lead qualification |
| `/services/performance-marketing` | Meta Ads / performance marketing agency |
| `/pricing` | website development cost India, ads management fees |
| `/solutions` | lead follow-up automation examples |

## Structured data (`src/lib/schema.ts` + `<JsonLd>`)
- Root: `ProfessionalService` with name, url, logo, email, telephone, sameAs, areaServed.
  **No address, rating, or priceRange unless real.**
- Service pages: `Service` (provider → org, areaServed, serviceType) + `BreadcrumbList`.
- `FAQPage` **only** when the same Q&As are visibly rendered on that page.
- Validate JSON by building and checking the rendered `<script type="application/ld+json">`.

## On-page
- One `h1` per page containing the topic; h2 per section; no skipped levels.
- Descriptive link text ("See eCommerce packages", not "here").
- Every service page links to: pricing, contact, at least two related services, work.
- Image `alt` describes content; decorative images `alt=""`.
- Clean, lowercase, hyphenated URLs. Never change an existing URL without a redirect in
  `next.config.mjs`.

## Sitemap / robots
- `src/app/sitemap.ts` lists every indexable route (derive service URLs from content).
- `robots.ts` allows all, disallows `/api/`, points to sitemap.

## Local SEO
- `areaServed`: India + "Worldwide" only. No fake local addresses or city landing pages
  without genuine local presence.

## Checklist
- [ ] Unique title + description + canonical per route.
- [ ] Sitemap includes the route; robots not blocking it.
- [ ] Heading outline sane (one h1).
- [ ] Schema matches visible content.
- [ ] OG image renders (`/opengraph-image`).
