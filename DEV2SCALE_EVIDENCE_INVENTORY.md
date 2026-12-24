# Dev2Scale — Evidence inventory

Audit date: 7 Dec 2026. Every asset that was supplied or found was inspected before use. Nothing below
was invented. Originals are kept, unmodified, in `/.evidence-private/` (gitignored: they contain
personal data) or where they were found. Public versions are new files under `public/images/work/`.

**Where the assets were.** None of them were in the repository. They came from three places:

- 18 screenshots pasted into the Claude Code session.
- The live site, https://gharbeyond.com, captured in headless Chrome on 7 Dec 2026.
- Files on this machine: `Desktop/Capcut_Exports`, `Desktop/ghar-beyond v0.1`,
  `Downloads/PatnaFashion-Campaigns-19-Sep-2026-18-Oct-2026.csv` and `Downloads/omid-dental-vapi-prompt.md`.

## Summary of what the evidence does and doesn't establish

| Claim | Status |
| --- | --- |
| Dev2Scale built gharbeyond.com | User-stated; site is live; source code is on this machine. **Publishable.** |
| GharBeyond features (11 destinations, 8 packages, filters, package pages, 9-field planner → WhatsApp) | **Verified** on the live site and in its source (`js/main.js`). |
| GharBeyond traffic, bookings or enquiries | **No evidence.** Not shown. |
| Patna Fashion ran Meta "Call now" ads with real in-store creatives | **Verified** (Ads Manager screenshots, ad preview, original creative exports). |
| Patna Fashion account totals, 7 Nov 2023 – 7 Dec 2026: 11 campaigns, 445 calls placed, ₹21.94 per call placed, ₹9,762.98 spent, 317,552 impressions | **Verified** (Ads Manager screenshot). These are account-level, not Durga-Puja-only. |
| Durga Puja campaign: ≈ ₹2,000 spend, ₹2 lakh+ sales | **Business-reported.** Shown with the brief's attribution note. ⚠ See discrepancy below. |
| Patna Fashion AI call agent exists | **User-stated only.** No implementation, configuration, recording or log was found. |
| AI receptionist "dental transcript" | ⚠ The screenshots show Vapi's **"Riley" template assistant for a fictional clinic ("Wellness Partners")**, booking a *primary-care* visit. They do not show a dental call. |
| Dental receptionist configuration | A script Dev2Scale wrote for a real, named US dental clinic (`omid-dental-vapi-prompt.md`). No evidence it was deployed. The clinic is **not named** on the site. |

### ⚠ Discrepancy to resolve: Durga Puja spend

The brief gives "approximately ₹2,000" Meta spend for the Durga Puja campaign. The only export on file
covering that season is `PatnaFashion-Campaigns-19-Sep-2026-18-Oct-2026.csv`. It shows a **single**
campaign, *PSH-Lead-Test*, with ₹347.64 spent, 10 calls placed, 7,025 impressions and a reach of 4,566.
That export may be filtered, may stop before the end of the festival (it ends 18 Oct), or the ₹2,000 may
cover campaigns outside it. The site shows the figure as given ("approximately ₹2,000", reported), not as
verified. **Please confirm the spend figure and the campaign dates.** The site's previous wording,
"₹2L+ in two days", was replaced with the brief's "during the campaign period".

### Founder content brief, 23 Dec 2026

- **Founder:** Kashif Ahmad, portrait and story supplied by the founder. Published on `/about` and the homepage.
- **Campaign figures:** 138 calls, ₹14.11 per call and 80,000+ impressions. 138 × ₹14.11 ≈ ₹1,950, which fits the
  ≈ ₹2,000 spend above. Published as "Reported by Dev2Scale"; still no Ads Manager export for the dates.
- **"In 2 days":** not published. Nothing on file supports the window; the site keeps "during the campaign period".
- **Testimonials (3):** drafts written by us, marked in the brief as not approved. Not published.

## Inventory

| # | Asset | Project | Information extracted | Public use | Required treatment |
|---|---|---|---|---|---|
| P1 | Pasted 1 — Ads Manager, Campaigns tab | Patna Fashion | Account "PatnaFashion"; date range Maximum 7 Nov 2023 – 7 Dec 2026; 11 campaigns with delivery (Wedding engagement, PF@Leads, Patna Fashion engagement, PSH-Lead-Test – Chhath puja, Chhath engagement, Staff hiring…). All optimise for **calls placed**. Totals: 445 calls, ₹21.94 per call, ₹9,762.98 spent, 317,552 impressions. | **Yes**, as supporting evidence | Cropped to the table and date range. Account ID and profile removed by the crop. Numbers untouched. → `patna-fashion/ads-manager-campaigns.webp` |
| P2 | Pasted 2 — Ad preview (feed + reels) | Patna Fashion | Two live placements. Feed: sherwani creative ("BEGUSARAI"), "Call now". Reels: "PATNA FASHION BEGUSARAI — BUY 2 GET 1 FREE", Hindi-English caption "🔥 बेगूसराय वालों! Men's Shopping का धमाकेदार ऑफर आ गया है!", store address, Call now button, 478 reactions. | **Yes** | Cropped to the two placements; on-creative phone numbers covered with a labelled "Number redacted" block. → `ad-preview-placements.webp` |
| P3 | Pasted 3 — Ads Manager, Ads tab (1 selected) | Patna Fashion | Ad-level rows: PF_ShadiAd@Engagement (37 calls, ₹28.73), Ad Copy-2-Chhath (28, ₹27.70), Ad Copy-1-Chhath (36, ₹10.00), New Engagement ad-2 (70, ₹14.83), New Engagement ad-1 (21, ₹12.16); 17 ads. | Kept on file, **not published** | Redundant with P1 and shows Chhath/wedding ads, not Durga Puja. Processed version exists (`ads-manager-ads.webp`) but is unused. |
| P4 | Pasted 4 — Ads Manager, Ad sets, "PATNA SARI HANDLOO…" | **Patna Sari Handloom (PSH)**, same owner as Patna Fashion (confirmed by the user, 13 Dec 2026) | Range Maximum 7 Nov 2023 – 7 Dec 2026; 23 ad sets, 6 rows visible. Delivered rows: wholesale Promotion 51 calls placed, ₹14.26/call, ₹727.21, 22,335 impr.; Begusarai-Saree – General Targetting Wholesale 30, ₹15.02, ₹450.68, 12,915; Saree Retail Detailed Targetting 11, ₹30.86, ₹339.44, 11,492. | **Yes** (user asked to add ad results, 13 Dec 2026) — `/work/psh-sarees` §06 and the /work summary | Cropped to the table → `psh-sarees/ads-manager-adsets.webp`; taskbar, profile and account ID removed; numbers untouched. Published as verified calls placed for **these three ad sets only** (92 calls, ₹1,517.33); never as store sales. The PSH-Lead-Test – Chhath puja campaign (P1: 64 calls, ₹17.74, ₹1,135.58) ran in the Patna Fashion account and is noted as already inside its 445 total. |
| P5–P13 | Pasted 5–13 — GharBeyond desktop/mobile screenshots | GharBeyond | Home hero, destinations grid with "Starts from" prices, packages, contact page, mobile views. | Replaced | Recaptured cleanly at 1440 px / 390 px from the live site instead (same content, no OS chrome or URL bar). The contact page was not recaptured: it shows the client's phone and email, which add nothing to the case study. |
| P14–P18 | Pasted 14–18 — Vapi dashboard, "Riley" call transcript | AI receptionist prototype | A test call to Vapi's Riley template ("Wellness Partners", primary care). Caller asks to book, asks for the first available slot, is a new patient, gives name, DOB and phone; assistant reads them back, offers two slots, "reserves" Friday 9:30, gives arrival instructions; caller asks for a reminder call. Also shows a second assistant, "Customer Support Assistant (Soniox · Anthropic · Vapi, v6)". | **Not as images.** Selected lines are quoted in a redesigned demo. | **Contains the operator's own full name, date of birth and phone number.** Never published; quoted lines use "[name]", "[date of birth]", "[phone number]". Screenshots stay in `.evidence-private/`. |
| G1 | gharbeyond.com, live (captured 7 Dec 2026) | GharBeyond | Title "Ghar Beyond, Travel Agency in Begusarai, Bihar"; nav Home, Destinations, Packages, Plan Your Trip, Services, Gallery, About, Contact; 11 destinations, 8 packages, 9 travel services; filter buttons; package pages with Highlights, Itinerary, Included / Not included, FAQ, WhatsApp card, "Pricing is confirmed after your travel dates…"; planner with 9 fields (name, mobile, email, destination, date, travellers, trip type, budget, requirements) that opens WhatsApp with a structured message; floating WhatsApp; "Book a video consultation"; Vercel Analytics script. | **Yes**, the case study's visual core | 9 screenshots → `gharbeyond/*.webp` (desktop 1440×900 @1.5x, mobile 390×844 @2x). |
| G2 | `Desktop/ghar-beyond v0.1` source | GharBeyond | Static HTML/CSS/vanilla JS; content in `js/data/destinations.js` and `packages.js`; WhatsApp, phone, email and meeting link in one `config.js`; `sitemap.xml`, `robots.txt`, `vercel.json`. README notes testimonial text and some images are placeholders to be replaced before launch. | Facts only | Used to describe implementation decisions. Image assets in it are travel photography, not our work, and are not reused. |
| G3 | `Downloads/Ghar Beyond … Poster.png` ×3, `Capcut_Exports/Ghar_Beyond_Ad1`, `Gharbeyondfinal01` | GharBeyond (marketing) | Ad and poster creatives for GharBeyond. | Not used | Out of scope for a website case study. Possible future "GharBeyond campaign" entry once you confirm they ran. |
| C1 | `Capcut_Exports/PatnaFashionReel01-Cover.jpg` (12 Oct 2026) | Patna Fashion | Original "Buy 2 Get 1 Free" creative: name + town, offer, real in-store stock, call bar, store address. Same creative as the live reels placement in P2. | **Yes**, the hero creative | Resized to 900 px; phone number covered with a labelled block. → `creative-buy-2-get-1.webp` |
| C2 | `Capcut_Exports/PatnaFashion_ShadiSeasonAd.mp4` (24 Nov 2026) | Patna Fashion | Wedding-season creative: sherwanis (Louis Mark), "PATNA FASHION BEGUSARAI", call bar. Same creative as the feed placement in P2 / ad "PF_ShadiAd@Engagement". | **Yes**, labelled as the wedding-season variation | Frame at 4 s → `creative-wedding-season.webp`, phone redacted. |
| C3 | `Capcut_Exports/Patna_FashionAD1.mp4`, `Patna_Fashion_AD.mp4` (5 Oct 2026) | Patna Fashion | Town-first opener (Begusarai station sign → market street) with an animated call bar. | **No (for now)** | Carries a **"Damsonic Digital"** watermark. Confirm who produced it before Dev2Scale presents it as its work. |
| C4 | `Desktop/PatnaFashion_Footage/*.mp4` (20–23 Sep 2026) | Patna Fashion | Raw in-store footage (~130 clips). | No | Raw material, not a finished creative. |
| C5 | `Downloads/PatnaFashion-Campaigns-19-Sep-2026-18-Oct-2026.csv` | Patna Fashion | PSH-Lead-Test: 10 calls placed, ₹34.76 per call, ₹347.64 spent, 7,025 impressions, 4,566 reach, ₹400/day budget. | Internal | The only season-specific export. See the discrepancy section. |
| D1 | `Downloads/omid-dental-vapi-prompt.md` | AI receptionist prototype | Dental receptionist configuration: short spoken turns, one question at a time; spell back name, phone and email; final summary before booking; emergencies (life-threatening → 911/ER, urgent → earliest emergency slot); never diagnose or promise outcomes; never guarantee insurance; hand off to the office team when unsure; collect only what is needed. | **Rules only**, without the clinic or dentist name | Names a real clinic and dentist; no evidence of deployment or permission. Published as "a configuration we wrote for a dental practice". |
| D2 | `Downloads/Omid Dental Policies.docx` | — | Not opened for publishing; client policy document. | No | Internal reference only. |
| X1 | `Desktop/Media/screenshots/*Meta Ads.jpg` (June 2025) | — | Meta interest-targeting picker (music interests). | No | Unrelated. |
| A1 | Owner-supplied store admin screenshots (22–25.png, 13 Dec 2026) | PSH store | Admin dashboard (30-day revenue ₹2,940, 1 order, launch checklist 8/9), best sellers / low stock / orders by status, mobile admin menu and products list. | **Yes**, `/work/psh-sarees` §05 | Overlay icon cropped out; truncated order row cropped off. Figures captioned as the first pre-launch order, **not** a result; never quoted in copy. |
| X2 | Patna Saree Handloom inventory, playbook, bills, GST certificate | PSH (same owner as Patna Fashion) | Business documents. | No | Confidential. Not used for the store case study, which uses only what the store itself shows. |
| S1 | PSH store preview, `frontend-omega-red-85.vercel.app` (captured 13 Dec 2026) | PSH Sarees & Ethnic Wear | Title "PSH Sarees & Ethnic Wear"; shop by category, occasion, fabric and four price bands; Dhanteras, Diwali and Chhath collections; filters (category, fabric, colour, occasion, price) and sorting; product pages with PIN-code delivery check, Add to cart / Buy now; Razorpay (UPI, cards, netbanking); flat ₹50 shipping; suits and kurtis "Coming soon"; contact page says "Contact details coming soon"; served by Vercel. Domain not connected; a test product (`/product/dsfdsg`) is still listed. | **Yes**, the store case study (`/work/psh-sarees`) and the eCommerce service page | 10 screenshots → `psh-sarees/*.webp` (desktop 1440×900 @1.5x, mobile 390×844 @2x). Views chosen to exclude the test product. The cart shot holds only a product added for the capture; no personal data. Shown as "Built · launching soon"; no store numbers. Domain `patnasarihandloom.com` (given by the user, 13 Dec 2026) shown in frames; links stay on the preview, labelled "Launching at patnasarihandloom.com", until `pshStore.domainLive` is set to true (the domain did not resolve on 13 Dec 2026). |
| V1 | Owner-supplied film `Dev2Scale_Hindi_Calling_Agent_Demo.mp4` (24 Dec 2026, 1:13) | Real estate voice agent | Edited Hindi demo call with English subtitles and the captured details. | **Yes** | Re-encoded to 720×1280 → `public/videos/ai-voice-agent-real-estate-hindi-v1.mp4`. |
| V2 | Owner-supplied Vapi screen recording (24 Dec 2026, 1:24) | Real estate voice agent | The same call, uncut, in the Vapi dashboard. | **Cropped only** → `ai-voice-agent-full-call-hindi-v1.mp4` | The original shows an account email, browser tabs, credits, the system prompt, other assistants and a business name. Cropped to the transcript; the name is covered on screen and muted; English subtitles added. Replaced the clinic prototype (P14–P18, D1), which is no longer published. |

## Not found (see `DEV2SCALE_ASSET_REQUIREMENTS.md`)

- Any implementation, recording or log of the **Patna Fashion AI call agent**.
- A real **dental** call transcript.
- Ads Manager evidence scoped to the **Durga Puja** dates.
- Any client feedback or testimonial.
