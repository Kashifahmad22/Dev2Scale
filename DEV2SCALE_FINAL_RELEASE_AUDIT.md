# Dev2Scale — Final Release Audit

**Date:** 2026-12-07 · **Branch:** `main` (last commit `0227439 fix3`; all redesign work is uncommitted)
**Build audited:** isolated production build (`NEXT_DIST_DIR=.next-qa`, `next start -p 3100`), so the
running dev server (port 3000) was never touched. This is now the current release gate;
`DEV2SCALE_FINAL_QA_REPORT.md` is kept for history.

## Launch recommendation: **READY WITH CAVEATS**

The site is stable, accessible and honest in Chromium (Chrome, Edge) and Firefox. **Do not
rely on the contact form**: no delivery channel is configured, so it is disabled on purpose and
cannot send anything. Visitors are sent to WhatsApp, email, phone and Calendly instead, and all of
those links work. Before launch, either configure delivery and send a real test enquiry, or
consciously launch with the form disabled. Four content caveats (§11) need the owner's
confirmation. Safari, real phones and screen readers have not been tested.

---

## 1. Routes audited (18)

`/`, `/services`, `/services/websites`, `/services/ecommerce`, `/services/automation`,
`/services/ai-systems`, `/services/performance-marketing`, `/solutions`, `/work`,
`/work/gharbeyond`, `/work/patna-fashion`, `/work/ai-receptionist-prototype`, `/about`,
`/pricing`, `/process`, `/contact`, `/privacy`, `/terms`.

Also checked: `/sitemap.xml`, `/robots.txt`, `/icon.svg`, `/opengraph-image`, `/api/contact`, 404.

## 2. Tests executed and exact results

`package.json` has no unit or integration test scripts (`dev`, `build`, `start`, `lint`,
`format` and `typecheck` only), so none exist to run. Everything below was run against the final
build.

| Check | Tool | Result |
| --- | --- | --- |
| Typecheck | `npm run typecheck` | exit 0 |
| Lint | `npm run lint` | exit 0, "No ESLint warnings or errors" |
| Production build | `next build` | success, 24/24 static pages; `/` First Load JS 171 kB, shared 87.1 kB |
| Route smoke | curl | all 18 routes + sitemap, robots, icon and OG image return **200**; `/nope` returns **404** |
| Accessibility | axe-core 4.14.1 (WCAG 2.0/2.1/2.2 A+AA + best-practice), Chrome, 1440px, after scrolling the full page | **16/18 routes: 0 violations.** 2 routes: `color-contrast` on illustration steps that are not yet "reached" (see §3, P3) |
| Headings | DOM script | exactly **1 `<h1>` per route**; no skipped levels after the fix |
| Duplicate IDs | DOM script | **0** after the fix (previously the logo gradients on every page) |
| Images | DOM script | 0 `<img>` without `alt` |
| Icon-only controls | DOM script + Chrome AX tree | 0 unnamed links or buttons |
| `target="_blank"` | DOM script | 0 without `rel="noopener noreferrer"` |
| Responsive | Chrome, 18 routes × 375/390/768/1024/1440/1920 (108 page-widths) | **0** horizontal overflow, **0** clipped text, **0** console or network errors |
| Firefox | Firefox **161.0.1** (WebDriver BiDi), 18 routes × 390/1440 + interactions | 0 overflow, 1 h1 each, interactions pass, 0 errors on idle pages (see §8) |
| Edge | Edge **158** (Chromium), same script | all pass, 0 errors |
| Keyboard | puppeteer key presses | see §3; all pass |
| Reduced motion | `prefers-reduced-motion: reduce`, 1440 + 390 | no pinned scenes, 0 infinite animations, 0 invisible text before or after scrolling, rail navigation works, 0 console warnings |
| Internal links | crawl of all 18 routes | 24 unique internal URLs, **0 broken**; 34 in-page anchors, **0 missing** |
| External links | curl | Facebook, Instagram, LinkedIn, gharbeyond.com and Calendly all **200** |
| Contact API | curl | see §7 |
| Security headers | curl -I | `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` present; no `X-Powered-By` |

## 3. Accessibility findings

**Fixed:**

| # | Sev | Issue | Fix |
| --- | --- | --- | --- |
| A1 | P1 | Text contrast below 4.5:1 on 15 routes: section index numbers (`ink-muted/70`, about 2.8:1), small labels on dark backgrounds (`white/40`–`/45`, 3.8–4.45:1), demo tab numbers, the case-study journey strip, the connected-journey caption | Raised to `ink-muted` / `white/55` / `white/60` / `opacity-80`. Same look, now ≥4.5:1 |
| A2 | P1 | Ghar Beyond walkthrough faded inactive steps to 40% opacity (about 1.7–2.4:1) | No opacity fade. The current step is marked by an accent rule and a full-ink heading; other headings use `ink-muted` (≥4.5:1) |
| A3 | P2 | Duplicate `id`s (logo SVG gradients in both the navbar and footer) on every page | `useId()` per logo instance |
| A4 | P2 | `/contact`: heading jumped from h1 to h3 (form title) | Form headings are now `h2` |
| A5 | P2 | Reduced motion: stacked Gaps and Machine lists faded in on scroll (content depended on an animation) | Rendered statically under reduced motion |
| A6 | P3 | Footer social icon links did not say they open a new tab | Accessible name now ends "(opens in a new tab)" |

**Verified working (no change needed):**
- **Skip link:** the first Tab stop is "Skip to content", which jumps to `#main`.
- **Chapter index:** real links with single accessible names ("Recognise" and so on). The current chapter is exposed with `aria-current="step"` and updates after a jump. On screens under 1600px the hover label also appears on keyboard focus (opacity 1 on `:focus-visible`). Enter jumps to the right section (lands 96px below the top, under the header).
- **"Skip to the fix"** goes to `#machine` and **"Skip ahead"** goes to `#services`.
- **Connected-journey stages:**
  - They are real `<button>`s with `aria-current="step"`.
  - Enter jumps to that stage and keeps focus on the button, and Shift+Tab moves to the previous stage.
  - Off-stage links are `tabIndex=-1`, so there are no keyboard traps.
- **Progress indicators:** the gap progress bar is decorative (`aria-hidden`). Every gap's full content is in an sr-only list, and the stage list carries `aria-current`.
- **Mobile menu:** `aria-expanded` toggles, focus moves into the menu, body scroll locks, and Escape closes it and returns focus to the toggle.
- **Services dropdown:** Enter opens it, Escape closes it, and `aria-expanded` updates.
- **Focus ring:** 2px solid `#0B5FE8`. That is about 5.3:1 on light and about 3.9:1 on the night background, both meeting the 3:1 WCAG non-text minimum.
- **Contact form:**
  - Labels are tied to fields, and required fields are marked visually and for screen readers.
  - Errors use `aria-invalid` and `aria-describedby`, inside an `aria-live` region with `role="alert"`.
  - A success message gets focus.
  - The honeypot field is hidden from assistive technology.

**Remaining (P3, recorded):**
- **Animated illustrations** on `/solutions` (EnquiryJourney) and `/services/automation` (WorkflowCanvas) show steps that haven't been reached at 25% opacity while the sequence plays. They count as inactive, incidental parts of an illustration. They reach full contrast when active, and render final and static under reduced motion. axe still flags them (10 and 6 nodes).
- **Short mount fades** in the station screens of the connected journey (about 0.3s, opacity) still run under reduced motion. Nothing is hidden for good.

## 4. Responsive findings

**108 page-width combinations:** no horizontal overflow, no clipped text, no console errors and no failed requests.

Points checked specifically at 1440 and 390:
- **Chapter index:** adapts to light and dark sections; hidden below `xl`.
- **Sticky scenes:** the sticky element sits at `top: 0` while pinned (in Chrome and Firefox).
- **Connected-journey stages:** switch on scroll and on click.
- **Socials:** footer icons and contact-page buttons both checked.
- **Case studies:** Ghar Beyond and Patna Fashion layouts.
- **Prototype replay:** tabs switch with a click and with arrow keys, Home and End.
- **Mobile:** the mobile menu, and the contact form at 390.

## 5. Performance — actual lab measurements

Measured with in-page `PerformanceObserver` (LCP, CLS, Event Timing, Long Tasks) through Chrome
DevTools Protocol. These are **lab numbers from one machine, not field Core Web Vitals.** Mobile
profile: 390×844 @3x, latency 150 ms, about 1.6 Mbps down, CPU slowed 4×, cache disabled.

| Route | Mobile LCP | Mobile CLS | Desktop LCP | Desktop CLS | Transfer (JS / img / font, KB) |
| --- | --- | --- | --- | --- | --- |
| `/` before fix | 4,796 ms (1 run); 2,192–3,624 ms (3 runs) | 0.000 | 424 ms | 0.001 | 201 / 0 / 255 |
| `/` **after fix** | **1,960–2,028 ms** (2 runs); 4,112 ms in a cold first run where first paint itself was 4.1 s | 0.000 | — | — | — |
| `/services/websites` | 1,840 ms | 0.002 | 248 ms | 0.000 | 204 / 0 / 239 |
| `/work/gharbeyond` | 2,220 ms | 0.000 | 252 ms | 0.000 | 196 / 67 / 152 |
| `/work/patna-fashion` | 2,924 ms | 0.000 | 308 ms | 0.002 | 193 / 212 / 255 |
| `/work/ai-receptionist-prototype` | 1,760 ms | 0.007 | 240 ms | 0.020 | 207 / 0 / 152 |
| `/contact` | 1,584 ms | 0.000 | 148 ms | 0.000 | 208 / 0 / 220 |

- **Fixed (P2):** the homepage's mobile LCP element is the hero intro paragraph. It faded in from `opacity: 0` after 460 ms, so LCP waited for the fade and for hydration. It now renders static, and LCP equals first paint.
- **INP:** not measurable without real users. One scripted click (the services menu, desktop) recorded an event duration of about 16 ms. No mobile INP figure is claimed.
- **Scroll smoothness:** a scripted full-page scroll gave a frame p95 of 7 ms on desktop and 7–21 ms on throttled mobile. Only 3 of 488 frames exceeded 50 ms (homepage, mobile).
- **Main thread (mobile, 4× CPU):**
  - The homepage has about 0.4–0.7 s long tasks during hydration; other routes total 0.2–0.8 s.
  - Scroll handlers are passive and batched with `requestAnimationFrame`, with listeners cleaned up.
  - Scroll-scene state uses `setState` with a primitive index, so React skips the re-render when the value is unchanged.
- **Images:** all `next/image` with `sizes`. No image above 320 KB is transferred on any page.
- **Third-party scripts:** none.
- **Not fixed (P2): fonts are 152–255 KB per page** across five families (Bricolage Grotesque, Inter, Instrument Serif, JetBrains Mono, Montserrat 700). Trimming weights or subsets would help slow connections; that is a design decision, so it is left for the owner.

## 6. SEO and social sharing

- **Titles and descriptions:** unique on all 18 routes (no duplicates). Descriptions run 89–232 characters, and two case-study descriptions are over 200 (P3).
- **Canonical and `og:url`:** absolute `https://dev2scale.com/...` everywhere. No localhost or staging URLs, and no `noindex` anywhere.
- **Fixed (P2):** only `/` had `og:image` and `twitter:image`, because a page-level `openGraph` object replaced the inherited image. `buildMetadata` now references `/opengraph-image` (1200×630, with alt text) on every route, and the fix is verified on all 18.
- **Twitter card:** `summary_large_image` on every route.
- **Favicon:** `/icon.svg` (the new mark) on all routes.
- **Sitemap:** lists all 18 routes. **robots:** `Allow: /`, `Disallow: /api/`, with the sitemap and host set.
- **Structured data:**
  - Every route parses as valid JSON-LD: ProfessionalService + WebSite site-wide, BreadcrumbList on inner pages, Service on service pages, FAQPage where there are FAQs.
  - `sameAs` lists LinkedIn, Instagram and Facebook, matching `siteConfig.social` exactly.
- **Accuracy:** no ratings, reviews, testimonials, logos or awards anywhere.

**Social profiles:** the footer has LinkedIn, Instagram and Facebook; the contact page has Instagram, Facebook and LinkedIn; `sameAs` has all three. Every URL is identical to `siteConfig.social`. The Facebook URL resolves to the page "Dev2Scale". There are no duplicates. Hover, `focus-visible` and active states were checked.

## 7. Contact form delivery status — **NOT WORKING (deliberately disabled)**

No `.env.local` exists, so neither `RESEND_API_KEY` + `CONTACT_TO_EMAIL` nor `CONTACT_WEBHOOK_URL` is set. Verified against `/api/contact`:

| Request | Response |
| --- | --- |
| Valid payload | **503** `not_configured`: "Online enquiries aren't switched on yet. Please email, WhatsApp or book a call instead." |
| Too-fast submission | 422 `spam` |
| GET | 405 |
| `text/plain` body | 415 |

- **What the visitor sees:** the form's fieldset is disabled, with a visible notice and WhatsApp, email and Calendly links. **No email or webhook delivery was tested, because none is configured. No success state can be produced.**
- **Secrets:** no API keys or secrets appear in client code. Variables are read server-side only and documented in `.env.example`.
- **Service preselection (fixed, P1):**
  - `?need=` preselects the service, for all 6 `need` keys used on the site.
  - Before the fix, the homepage gap picker's prefill event overwrote a service the visitor had already chosen. Now a visitor's own choice is never replaced; verified by script.
  - A typed message was already protected.

**Calls to action checked:**
- 123 links to `/contact`, plus `?need=` links for websites, ecommerce, automation, ai-systems, performance-marketing and marketing. All resolve.
- The navbar "Book a free consultation" and the homepage hero "Discuss your business" go to `/contact`; "See where customers drop off" goes to `#gaps`. Case-study calls to action come from `src/content/work.ts` and go to `/contact?need=...`.

## 8. Browser and device coverage

| Environment | Status |
| --- | --- |
| Chrome (headless, puppeteer-core 23) | **Tested** — everything above |
| Edge 158 (Chromium) | **Tested** — routes at 390 and 1440, interactions |
| Firefox 161.0.1 | **Tested** — routes at 390 and 1440, sticky scenes, stage click, chapter index, prototype tabs, contact prefill, in-app navigation. During fast scripted navigation, Next.js logged 30 "Failed to fetch RSC payload" messages from prefetches cancelled by the next `goto`. On idle pages and real link navigation: 0 errors |
| Safari (macOS/iOS) | **Untested** — not available on this Windows machine |
| Real Android / iPhone | **Untested** — emulation is not physical-device testing. See `DEV2SCALE_MANUAL_DEVICE_QA.md` |
| Screen readers (NVDA, VoiceOver, TalkBack) | **Untested** — only the Chrome accessibility tree was checked |

## 9. Case-study integrity

| Item | Finding |
| --- | --- |
| Ghar Beyond | Real screenshots of the live site only. No traffic, revenue, booking or conversion figures anywhere. Work done and business results are kept separate. |
| Patna Fashion outcome | Exact approved sentence plus the attribution note. Only mention of ROAS is "We don't express this as a return on ad spend" (plus a generic "ROAS monitoring" service line in `agency.ts`). |
| Patna Fashion Ads Manager | 445 calls, ₹21.94 per call and 11 campaigns are labelled as account-level ("across the account", "Across the ad account's 11 campaigns", "Across all 11 campaigns"), with the period 7 Nov 2023 – 7 Dec 2026. Nowhere are they credited to the Durga Puja campaign. |
| **Spend discrepancy — OPEN** | The public copy says "approximately ₹2,000" (client-reported). The only export covering the season shows ₹347.64 for PSH-Lead-Test (19 Sep – 18 Oct). It's recorded in `DEV2SCALE_ASSET_REQUIREMENTS.md` and still unresolved. |
| **Call agent — OPEN** | The homepage and Patna page say "We built an AI call agent for Patna Fashion". That is the owner's statement in the brief, but no implementation, recording or configuration exists in the repository. Capabilities and status are left empty. |
| AI receptionist prototype | Labelled "Prototype · demonstration". No real practice is named, there are no outcomes, and personal details are placeholders. |
| Testimonials | `testimonials = []`, so the section renders nothing. |

## 10. Issues fixed in this audit

| Sev | Issue | Files |
| --- | --- | --- |
| P1 | Service prefill overwrote the visitor's own choice | `src/components/sections/ContactForm.tsx` |
| P1 | Contrast failures on 15 routes | `ui/SectionHeading.tsx`, `sections/work/JourneyStrip.tsx`, `sections/work/ScreenWalkthrough.tsx`, `sections/work/CallReplay.tsx`, `sections/demos/InteractiveDemos.tsx`, `sections/home/ConversionMachine.tsx`, `visuals/JourneyLine.tsx`, `visuals/EnquiryJourney.tsx`, `visuals/WorkflowCanvas.tsx`, `visuals/CallConsole.tsx` |
| P2 | Duplicate SVG gradient ids | `src/components/ui/Logo.tsx` |
| P2 | Heading order on `/contact` | `src/components/sections/ContactForm.tsx` |
| P2 | No OG or Twitter image on 17 routes | `src/lib/seo.ts` |
| P2 | Mobile homepage LCP held back by an opacity entrance | `src/components/sections/home/Hero.tsx`, `.claude/skills/motion-system/SKILL.md` |
| P2 | Reduced-motion lists depended on a scroll fade | `sections/home/Gaps.tsx`, `sections/home/ConversionMachine.tsx` |
| P3 | Social links didn't announce a new tab | `src/components/layout/Footer.tsx` |

No design system, positioning or animation was added; the existing look is unchanged except
for the contrast adjustments above.

## 11. Remaining blockers and caveats

1. **Contact form delivery is not configured** (high). Set the env vars, deploy, and send a real test enquiry. Confirm it arrives in the inbox or webhook, not just that the UI shows success.
2. **Durga Puja spend** (≈₹2,000 vs ₹347.64 in the only export): the owner needs to confirm.
3. **AI call agent:** a public "we built" claim with no evidence in the repository. Confirm it, or soften the wording.
4. **Client permissions:** written permission to publish the Ghar Beyond screenshots and the Patna Fashion creatives and Ads Manager screenshots is not on file.
5. **Safari, real devices and screen readers:** untested.
6. **P2 fonts:** 152–255 KB per page.
7. **P3:** illustration pending-state contrast, short mount fades under reduced motion, and two descriptions over 200 characters.
8. **Privacy note:** the Calendly URL uses a personal account username. It's public by design, but consider a business-named Calendly link.
9. **LinkedIn:** the company URL returns 200, but its content sits behind a login wall and couldn't be checked automatically.
