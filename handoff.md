# Handoff: PSH store case study, Dev2Scale fixes, PSH store polish

Session date: 13 December 2026. Two repositories were touched:

| Repo | Branch | State |
| --- | --- | --- |
| Dev2Scale site (this repo) | `redesign/build-automate-grow` | Committed and pushed with this file |
| PSH store (`Kashifahmad22/online_clothes_store-main`, local folder `online_clothes_store-main-main`) | `feature/cro-ui-upgrade` | **Uncommitted** local changes, listed below |

---

## 1. Dev2Scale site

### Already shipped earlier in the session
- `2f4a665` fix: fonts are self-hosted, so the Vercel build no longer depends on Google Fonts. The "Send on WhatsApp" icon is hidden below 360px so `/contact` doesn't overflow at 320px. The Vercel deploy succeeded.

### In this commit

**New case study: `/work/psh-sarees`** (`src/app/work/psh-sarees/page.tsx`, content in `pshStore` in `src/content/work.ts`)
- PSH Sarees & Ethnic Wear is the saree sister brand of Patna Fashion, with the same owner (confirmed by the user). Status: "Built · launching soon".
- Sections:
  - Hero
  - Facts
  - 01 business
  - 02 challenge
  - 03 six-screen walkthrough
  - 04 mobile (night)
  - **05 store admin**
  - **06 Build + Grow: verified ad results**
  - 07 decisions, with the festive collection frame
  - 08 what it demonstrates, plus an honesty note
  - Final CTA
- 15 images are in `public/images/work/psh-sarees/`:
  - Store screenshots, captured from the preview deployment: desktop 1440×900 @1.5x, mobile 390×844 @2x.
  - `ads-manager-adsets.webp`.
  - 4 admin screenshots. These were supplied by the owner, with the overlay icon and the truncated order row cropped out.

**Domain**
- `displayDomain: "patnasarihandloom.com"` is shown in browser frames.
- `domainLive: false` keeps links on the Vercel preview, labelled "Launching at patnasarihandloom.com · preview link for now". The domain didn't resolve on 13 Dec 2026.
- **When the domain is live, set `domainLive: true`.** All links then switch to "Visit patnasarihandloom.com" through `pshLinkText` and `pshLinkLabel`.
- Never show `psh.com`: it belongs to someone else.

**Ad results** (evidence row P4; the screenshot is in `.evidence-private/`, which is gitignored)
- 92 calls placed and ₹1,517.33 spent across three ad sets in the PSH Meta account:
  - wholesale: 51 calls at ₹14.26 per call
  - Begusarai wholesale: 30 calls at ₹15.02 per call
  - retail: 11 calls at ₹30.86 per call
- These are labelled as verified calls placed for these three ad sets only, never as store sales or ROAS. The screenshot shows 6 of the 23 ad sets.
- The Chhath Puja campaign (64 calls, ₹1,135.58) ran from the Patna Fashion account. It is already inside that account's 445 calls, so it is mentioned but not added.

**Admin screenshots** (evidence row A1)
- The dashboard shows ₹2,940 and 1 order. It is captioned as the first pre-launch order, not a result, and the figure is never quoted in copy.
- If the owner doesn't want it public, swap in another view.

**Other pages**
- `/work`: PSH is project 02, with the line "Same owner ↓" leading to Patna Fashion (03). It mentions the verified call count.
- `/services/ecommerce`: a `StoreShowcase` block sits above the package.
- `/services/performance-marketing`: a link to the store.
- `/work/patna-fashion`: a "Same owner, online" note.
- `sitemap.ts` includes the new route.

**Accessibility fix**
- `visuals/EnquiryJourney` and `visuals/WorkflowCanvas` used to ghost upcoming log lines at 25% opacity, which failed contrast on `/solutions` and `/services/automation`.
- Pending lines are now invisible and `aria-hidden`, and each appears when its step happens.

**Docs**
- `DEV2SCALE_EVIDENCE_INVENTORY.md`: rows P4 (now published), A1 (new) and S1 (updated).
- `.claude/skills/case-study-integrity/SKILL.md`: the PSH rules.

### Checks run (isolated build in `.next-qa`, served on :3100)
- `npm run typecheck`, `npm run lint` and the production build pass.
- Overflow sweep: 19 routes × 10 widths (320 to 1920), with 0 overflow, clipping, console or network errors.
- axe (WCAG 2.2 AA):
  - The full audit is clean on all 19 routes.
  - A spot check of `/solutions`, `/services/automation` and the homepage once flagged 2 contrast issues while a log line was fading in, and none on a second run.

### Deliberately not committed
- `tsconfig.json`: the user's own pre-existing modification.
- `docs/design-overhaul/`, `docs/design-research/`, `docs/visual-refinement/`: the user's working folders.

### Known open items
- The live store still lists a test product at `/product/dsfdsg`. The case study screenshots avoid it.
- The repo files aren't Prettier-formatted as a whole. That predates this session; no mass reformat was done.

---

## 2. PSH store (separate repo, uncommitted)

Folder: `online_clothes_store-main-main/frontend` (Vite + React). It is **not** part of the Dev2Scale repo.

| File | Change |
| --- | --- |
| `src/utils/policyFormat.js` | Rewritten parser. It turns the admin's policy text, whether Markdown or plain, into headings, lists, detail rows and a sign-off. It strips `#`/`**`, pulls out "Last updated", drops a duplicate title and renumbers sections. The output is plain data: no HTML injection. |
| `src/pages/Policy.jsx` | New policy layout: "Last updated" pill, numbered table of contents, serif numbered headings, styled lists, a contact details card and the sign-off. |
| `src/styles/theme.css` | "Policy documents" style block: 70ch measure, serif headings, a details card that stacks below 560px. |
| `src/utils/contactDisplay.js` (new) | Display tidy-ups: a space after commas in the address, "24*7" becomes "Open 24/7", and the "Sold by" line is hidden when it repeats the business name. |
| `src/context/ShopContext.jsx` | Applies `tidySiteSettings` to the settings loaded from the API. |
| `tests/policyFormat.test.js`, `tests/contactDisplay.test.js` | 8 tests. `npm test` passes 226/226. |
| `docs/policy-content/{privacy,terms,shipping,returns}.md` (new) | Cleaned policy texts **to paste into the store admin**. Shopify mentions removed, email corrected to support@patnasarihandloom.com, terms numbered from 1, duplicate title removed. |

Store checks: all tests pass and the Vite build is OK. Lint shows 17 problems, the same count as before. All four policy pages were checked at 1440 and 390 with no leftover symbols and no overflow.

### Store owner to-do (admin side, not code)
1. Paste the four cleaned policies. First confirm:
   - The phone vs WhatsApp numbers. The texts list one number as Phone and the other as WhatsApp; check which is which.
   - The "Last updated" date. It defaults to 13 December 2026.
   - **Cash on Delivery**. Shipping and returns mention it, but the store takes online payment only, through Razorpay.
2. Add the GSTIN and registered address. This is the last item on the launch checklist (8/9).
3. Fix the source data: the address commas, "24*7" in hours, and the seller info duplicating the business name. The display fixes only cover these up.
4. Delete the test product `/product/dsfdsg`.
5. Connect patnasarihandloom.com, then set `domainLive: true` on the Dev2Scale site.

The store's `frontend/.env` holds backend secrets. It is gitignored: never commit it or paste it anywhere.
