---
name: production-readiness
description: Release gate for the Dev2Scale site — security headers, form/API hardening, environment variables, error handling, accessibility, SEO and build verification, deployment steps and final acceptance testing. Use before declaring work done, before deploys, and when touching API routes, env vars or next.config.
---

# Production Readiness

## When to use
Before saying "done", before deploying, when editing `src/app/api/*`, `src/lib/contact.ts`,
`next.config.mjs`, or environment variables.

## Security
- Secrets only in server env vars (`RESEND_API_KEY`, `CONTACT_WEBHOOK_SECRET` …); never
  `NEXT_PUBLIC_`. `.env*` git-ignored; `.env.example` documents every variable.
- API route: accepts POST JSON only; validates every field server-side (type, length,
  format); rejects unknown sizes (> 10 kB); honeypot + minimum-time check; per-IP rate
  limit (in-memory, per instance — note limits); escapes user input in emails; never
  echoes stack traces.
- Security headers in `next.config.mjs`: `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`,
  `Permissions-Policy` minimal. `poweredByHeader: false`.
- External links `rel="noopener noreferrer"`; iframes sandboxed + lazy.

## Forms (honesty gate)
- **WhatsApp handoff (primary, when `siteConfig.contact.whatsapp` is a valid wa.me link):**
  after validation the form opens WhatsApp with the enquiry typed out (`formatEnquiryForWhatsApp`).
  The confirmation must say it is sent only when the visitor taps Send — never "sent" or
  "received". `window.open` is called synchronously in the submit handler (pop-up blockers);
  if blocked, the confirmation shows an "Open WhatsApp" button. Email/phone are optional on
  this path. If email/webhook is configured too, a copy is POSTed in the background
  (`keepalive`), and "A copy has also reached our inbox" shows only on `{ ok: true }`.
- Server path: success UI renders **only** when the API returns `{ ok: true }` after at
  least one delivery channel accepted the message.
- If neither WhatsApp nor a server channel is configured, the form is disabled with a
  visible explanation and alternative contact routes. The API returns 503 `not_configured`.
- Network/server errors show a retry message plus direct contact options; input is kept.

## Error handling
- `app/not-found.tsx` branded 404 with links home/services/contact.
- `app/error.tsx` client error boundary with retry.

## Acceptance tests (run all)
```bash
npm run typecheck && npm run lint && npm run build
npm run start &
# every route returns 200
for p in / /services /services/websites /services/ecommerce /services/automation \
  /services/ai-systems /services/performance-marketing /solutions /work /about \
  /pricing /process /contact /privacy /terms /sitemap.xml /robots.txt; do
  curl -s -o /dev/null -w "%{http_code} $p\n" localhost:3000$p; done
curl -s -o /dev/null -w "%{http_code} 404 check\n" localhost:3000/nope   # expect 404
# API
curl -s -XPOST localhost:3000/api/contact -H 'content-type: application/json' -d '{}'
```
Plus: responsive-qa checklist, console free of errors/hydration warnings, keyboard pass.

## Deployment (Vercel or any Node host)
1. Set env vars (see `.env.example`) in the host. 2. `npm ci && npm run build`.
3. `npm run start` (Node 18.17+). 4. Point `NEXT_PUBLIC_SITE_URL`/`siteConfig.url` at the
production domain. 5. Submit sitemap in Search Console. 6. Send a real test enquiry and
confirm it arrives.

## Done means
All checks above pass and results are recorded in `DEV2SCALE_FINAL_QA_REPORT.md`, including
anything not verified.
