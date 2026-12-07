# Dev2Scale — Design Direction

Date: 7 December 2026. Written after inspecting the live production build at
full scale (1440 × 900 first viewport, plus scrolled viewports), the previous
reports, and the screenshots in `docs/visual-refinement/`.

## 1. Why the site still falls short

The site is consistent, responsive and honest. It is not impressive. Seen as a
first-time prospective client:

1. **No first-impression moment.** The hero is pale beige on beige. The headline
   ("Build better. Automate smarter. Grow faster.") is a slogan any agency could
   use. Nothing above the fold signals craft or confidence.
2. **The visuals are skeletons, not products.** Hero, service heroes and
   wireframes are built from grey bars standing in for text. They read as
   loading placeholders. An agency that sells interfaces should show interfaces.
3. **One visual voice for everything.** Every heading is "sans phrase + serif
   italic phrase". Every section starts with "(01) LABEL ——". Repeated on every
   section, it stops being identity and becomes a template signature.
4. **Low contrast and no drama.** Almost every section is light. Dark appears
   only for the demos and the footer. Nothing changes pace from section to
   section.
5. **Text explains; visuals don't demonstrate.** Services, pillars and process
   are communicated mainly in paragraphs and lists. The real proof (working
   demos) sits halfway down the page.
6. **Type that is too polite.** The hero tops out at about 76 px. Headlines
   never become the composition, which leading agency sites use them for.
7. **Services read as a menu.** The services list is tidy rows of names. It does
   not show what Dev2Scale actually delivers.

## 2. Creative direction — "One enquiry, followed end to end"

Dev2Scale's real differentiator is the connection: a customer finds the
business, gets an answer, becomes a booking or an order, and the business can
see what worked. The site follows **one enquiry** through that system.

Each pillar is a chapter of that journey, told with **interfaces, not
illustrations**: a website on a phone, a WhatsApp reply, a workflow running, a
CRM card moving to "Booked", a campaign read-out. All of it is labelled as
illustration and uses the fictional businesses already used in the demos.

**Feel:** dark-led and confident, editorial typography at poster scale, product
UI rendered with care, and a single accent "signal" line that ties stages
together.

## 3. Visual principles

1. **Type is the composition.** The hero H1 reaches 7–8 rem. Section titles are
   large two-tone sentences (strong ink + muted continuation) instead of
   sans + serif. Serif italic is reserved for at most one moment per page
   (hero and closing invitation).
2. **Show the artefact.** Every visual is a believable interface with real
   (fictional, labelled) content: no grey bars, no blobs, no icons standing in
   for meaning.
3. **Dark and light chapters.** Night bands carry the system: hero, Automate
   chapter, demos and close. Light bands carry the explanation. The pace
   alternates on purpose.
4. **Transitions that connect.** The hero console overlaps into the next
   section. Chapters share a signal rail and a numbered stage marker, so the
   page reads as one continuous story.
5. **One signature motif.** The signal: a thin accent line with a travelling
   pulse joining stages (hero journey, workflow canvas, chapter rail). It is
   used only where something actually flows.
6. **Motion explains.** Auto-advancing journey stages, a workflow run, a CRM
   card moving columns. All pause on hover, are clickable, and stop completely
   under reduced motion.
7. **Restraint elsewhere.** No gradients, glows, glass or decorative shapes.
   Hairlines, generous space and type do the rest.
8. **Honesty is visible.** Labels such as "Illustration · fictional business"
   and "Demonstration" are designed as part of the UI, not hidden.

## 4. Homepage composition

| # | Section | Tone | Composition |
| --- | --- | --- | --- |
| 1 | Hero | Night | Left: poster-scale stacked H1 "Build. / Automate. / Grow." with pillar markers, the core message, and CTAs. Right: the **Enquiry Journey** console, an interactive window with 4 stages (Presence → Automation → Conversion → Growth): phone website and form, WhatsApp reply and workflow log, CRM card moving to Booked, source read-out. The console overlaps into the next section |
| 2 | Proof | Canvas | A confident typographic statement, "Prices on the page. Demos you can click. Results with their source. Accounts in your name.", each phrase linking to where it can be checked. Tools line beneath |
| 3 | Problems | Paper | Large two-tone statement plus six quote-led problems (compact) |
| 4 | Chapters 01–03 (services) | Canvas / Night / Paper | Each chapter: a giant numeral, the verb, value, outcomes and its services with one-line descriptions, beside a large product visual: **Build** (website on browser and phone with store card), **Automate** (workflow canvas executing on night), **Grow** (campaign board: ad, funnel, monthly decisions). This replaces the plain services list |
| 5 | Demonstrations | Night | Interactive demos in a console layout |
| 6 | Work | Canvas | **Project showcase**: poster-scale client name, result band with evidence, story. Reusable for future projects |
| 7 | Process + pricing | Paper | Process track and price sheet |
| 8 | About | Canvas | Founder-led principles |
| 9 | FAQ | Paper | Accordion |
| 10 | Closing invitation | Night | Poster-scale "Let's build what's next." with the enquiry form |

## 5. Service-page visual direction

All five keep shared DNA (type, signal motif, stage markers). Each gets its own
hero tone, hero artefact and scope composition:

| Service | Hero | Artefact | Scope |
| --- | --- | --- | --- |
| Websites | Light | Browser and phone website for a fictional clinic, with call/WhatsApp/enquire routes and an "Enquiry received" toast | Annotated page anatomy |
| eCommerce | Paper | Storefront product grid, product detail and order timeline (paid → packed → shipped) | Annotated store anatomy |
| Automation | Night | Workflow canvas executing: trigger, reply, CRM and alert branches, follow-up timer | Pipeline |
| AI Systems | Night | AI call console: live transcript, captured fields, hand-off summary | Large-type index |
| Performance Marketing | Light | Campaign board: ad creative, ad → page → enquiry → sale funnel, scale / keep / stop decisions | Plan & launch / Run & improve |

## 6. Other pages

- **Page heroes:** larger type, two-tone titles, optional night tone.
- **Work:** reusable `ProjectShowcase` at poster scale.
- **About / Process / Pricing / Solutions / Contact / Legal:** inherit the new
  type system and heroes. Content structure stays as reviewed in the previous
  round.

## 7. Original visual assets to build

Each is a React/CSS component; no raster art and no third-party imagery.

1. `EnquiryJourney` — interactive four-stage hero console.
2. `WebsiteMock` — browser and phone website with real copy.
3. `StoreMock` — storefront, product and order timeline.
4. `WorkflowCanvas` — node graph with a running execution state.
5. `CallConsole` — AI conversation with captured fields.
6. `CampaignBoard` — ad card, funnel and monthly decisions.
7. `ProjectShowcase` — case-study presentation system.
8. Signal motif utilities: rail, pulse and stage marker.

## 8. Quality references (principles, not templates)

Patterns common to current leading agency sites, and adopted here:
- headline-led heroes with the main CTA in the first viewport;
- immersive, poster-like case-study presentation;
- product interfaces as proof;
- deliberate pacing between dark and light;
- microinteractions that explain rather than decorate.

No other agency's layout, branding or assets are reproduced.

---

## 9. Implementation record (what was built)

### Homepage, in order
| # | Section | Surface | What changed |
| --- | --- | --- | --- |
| 1 | Hero | night | Poster-scale "Build. / Automate. / Grow." (`text-display-2xl`) with pillar notes; the interactive **Enquiry Journey** console (Presence → Automation → Conversion → Growth tabs, cumulative log, auto-advance with progress bar, pauses on hover/focus, static under reduced motion) overlaps the next section. |
| 2 | "Before you call us" | canvas | Editorial statement of four checkable promises with numbered footnotes linking to pricing, work, demos and process; tools line with a no-endorsement note. |
| 3 | Problems | paper | Same sticky statement layout; serif quotes replaced by medium-weight sans. |
| 4–6 | Chapters 01 Build / 02 Automate / 03 Grow | canvas / night / paper | Replace the old pillar triptych and the services list. Each chapter: giant background numeral, two-tone verb, promise, outcomes, a realistic product visual (`WebsiteMock` + store card, a running `WorkflowCanvas` with execution log, `CampaignBoard`) and service rows linking to every service page. |
| 7 | Demos | night | Unchanged interactive demos under the new heading style. |
| 8 | Work | canvas | `ProjectShowcase`: client name and "₹2L+" set as type, "Client-reported" evidence chip and the attribution caveat directly beside the figure. Renders every entry in `workItems`, so new projects appear without layout work. |
| 9–11 | Process · Pricing · About | paper / canvas / paper | Kept; new eyebrow and heading style. |
| 12 | FAQ | canvas | Kept. |
| 13 | Closing CTA | night | Full-width poster headline (the one serif moment), "what happens next" steps, then the enquiry form. Form architecture unchanged. |

**Removed from the homepage:** the Industries list (still on `/solutions`). Reason: the hero's audience
line already says who we serve, and the list added length without a decision for the visitor.

### Inner pages
- **Service heroes** now carry half-width product visuals with distinct surfaces: Websites (canvas,
  clinic site + phone), eCommerce (paper, product page + order status + WhatsApp shipping note),
  Automation (night, live workflow), AI Systems (night, call console with transcript and captured
  fields), Performance Marketing (canvas, campaign board). The navbar switches to its inverse style
  over the night heroes (`DARK_HERO_ROUTES`).
- **About**: hero aside shows the three parts of a business that usually work alone joining into one
  customer record (`ConnectedParts`).
- **Process**: hero aside shows a fictional project view mid-build with a design waiting for approval
  and the next milestone payment (30% after design approval, which matches `paymentTerms`).
- **Work**: uses the same `ProjectShowcase` as the homepage.
- **Solutions, Contact, Pricing, Privacy, Terms**: inherit the new hero (text-only heroes now set at
  `text-display-xl`), eyebrows and two-tone headings. Solutions quotes lost their serif.
- **Site-wide**: eyebrows are now a 3px marker bar + mono label (no "(01) … ——"); serif accents are
  limited to the closing CTA and 404.

### New components
`src/components/visuals/`: `EnquiryJourney` (client), `WorkflowCanvas` (client), `WebsiteMock`,
`StoreMock`, `CallConsole`, `CampaignBoard`, `ProjectTracker`, `ConnectedParts`.
`src/components/ui/ProjectShowcase`, `src/components/sections/home/Chapters`.
`PageHero` gained `tone` (canvas/paper/night) and `wideAside`; `Breadcrumbs` gained `tone`.
Removed: `home/HeroSystem` (replaced by `EnquiryJourney`).

### Integrity
All businesses in visuals (Lakeside Dental, Studio Arc, Riya Mehta, Dr. Shah) are fictional and
every visual is captioned "Illustration". No visual contains metrics; the campaign board uses
scale/keep/stop decisions instead of numbers. The only result shown remains Patna Fashion's
client-reported ₹2L+ with its attribution caveat. No new prices, clients, logos or testimonials.

## 10. QA (final)
- `npm run typecheck`, `npm run lint`, `npm run build`: pass.
- Production sweep (`next start`): 16 routes × 375/390/768/1024/1440/1920 = 96 checks, then a
  40-check re-sweep of the pages changed afterwards. No horizontal overflow, exactly one `h1` per
  page, no console errors (the only log is the expected 404 on the not-found test route).
- Screenshots inspected at 1440, 768 and 390 for every changed page. Issues found and fixed during
  inspection: hero pillar note wrapping; the workflow canvas clipping its right column (re-laid out as
  a vertical flow that fits any width); store card crowding the website mock on mobile (hidden below
  `sm`); oversized ad creative on mobile; duplicated illustration label in the performance hero; a
  large empty gap above the case study on `/work`; text-only About/Process heroes (asides added).
- Reduced motion: `EnquiryJourney` stops auto-advancing and `WorkflowCanvas` renders its completed
  state; tabs are keyboard operable (arrow keys, roving tabindex).
- Screenshots: `docs/design-overhaul/`.

### Known limits / next steps
- The Solutions and Contact heroes remain text-led (the page body delivers the visual: demos and the
  form). A future pass could give Solutions a problem-to-fix visual.
- Real project imagery for Patna Fashion can be added to `ProjectShowcase` once the client supplies
  permissioned assets.
- The enquiry form still shows its honest "not switched on" notice until the delivery env vars are set.

## 11. Motion & conversion-machine pass
- **Positioning:** the site now presents Dev2Scale's work as a conversion machine — traffic in,
  customers out. Hero copy: "We turn your ads, website and inbox into one conversion machine…";
  secondary CTA "See how it works" jumps to the machine.
- **Homepage order:** Hero → Credibility → Problems (the leaks) → **Conversion Machine** (the fix:
  pinned scroll scene, Attract → Convert → Respond → Qualify → Close, each station linked to its
  service) → capability marquee → Build / Automate / Grow chapters → Demos → Work → …
- **Motion kit** (`src/components/motion/`, rules in `.claude/skills/motion-system`): scroll progress
  bar, scroll-linked text reveal, marquee, contained spotlight hovers, parallax numerals, count-up on
  the real ₹2L+ figure, masked word rise on the hero headline. Patterns from React Bits / Magic UI /
  Aceternity, rebuilt on the existing Framer Motion dependency — no new packages.
- **Fixed:** reduced-motion visitors previously triggered a hydration mismatch (hero console);
  all motion components now use `useSafeReducedMotion`.
- **QA:** typecheck + lint pass; 24-check sweep (home, work, pricing, websites × 6 widths) clean; reduced-motion
  run clean; pinned scene inspected at 1024 / 1440 and stacked version at 390.
