# Dev2Scale — Keep / Improve / Rebuild / Remove

Assessment of the site as of 2026-12-07, before the story-driven pass. Judged against the new
storyline **Understand → Recognise → Envision → Trust → Act**, the project skills
(`premium-agency-design`, `conversion-optimization`, `case-study-integrity`,
`motion-system`) and the Polarein motion study.

## The core diagnosis
The homepage is a sequence of good sections that each restart the conversation. Three things
make it feel generic:
1. **The hero sells three verbs** ("Build. Automate. Grow."), not a point of view. Every agency
   can say those words, and they frame us as a menu of services.
2. **BUILD / AUTOMATE / GROW dominate.** Three full-screen chapters plus pillar labels
   everywhere turn the philosophy into the site map. The brief asks for it to be an
   undercurrent.
3. **No visual thread.** The hero console, the conversion machine, the chapters and the demos
   each introduce a new visual idea, so nothing evolves.

## Homepage
| Section | Verdict | Why |
| --- | --- | --- |
| Navbar (dark/light by route, primary CTA) | **IMPROVE** | Works; add a compact state on scroll so the CTA stays prominent without the full bar (Polarein principle). |
| Hero copy ("Build. Automate. Grow.") | **REBUILD** | No point of view; reads as a service list. Replace with a headline about *where businesses actually lose customers*. |
| Hero visual: `EnquiryJourney` console | **IMPROVE → relocate** | A strong, accessible interactive piece, but it duplicates the Conversion Machine's story. Move it to the Solutions hero (which the last QA flagged as text-only). |
| Credibility statement ("Before you call us") | **IMPROVE** | Good honest proof, but it sits before the visitor has a problem in mind. Move it to the Trust chapter, next to the work. |
| Problems (sticky statement + six quotes) | **IMPROVE (rebuild the layout)** | The *copy* is the best on the site: real situations in the visitor's own words, and the insight "connection problems". Keep every word; replace the grid with a pinned "journey with leaks" visual so the visitor *sees* where the customer is lost. |
| Conversion Machine (pinned five stations) | **IMPROVE** | Right idea, right motion. Recast as Chapter 3, "the connected journey", using the same journey line as the hero; stations become touchpoints that show which capability closes each gap. |
| Capability marquee | **REMOVE** | A ticker of service names is the generic agency pattern the brief rejects, and it interrupts the story right after the strongest chapter. |
| Chapters 01 Build / 02 Automate / 03 Grow | **REBUILD** | Three full-width service chapters make the pillars dominate. The product visuals inside are **KEEP**. Rebuild as one "what it looks like built" chapter: an artefact switcher with *how we think* annotations. |
| `WebsiteMock`, `StoreMock`, `WorkflowCanvas`, `CallConsole`, `CampaignBoard` | **KEEP** | Realistic, labelled, fictional, honest. They are the evidence of craft; reuse them in the expertise chapter. |
| Interactive demos (four) | **KEEP** | Real interactivity, labelled demonstrations. Place them after the artefacts as "try it yourself". |
| `ProjectShowcase` (Patna Fashion) | **KEEP + IMPROVE** | Honest poster with the evidence chip and caveat, plus a count-up. Add the approach (problem → what we did → what's known) framing that the brief asks for, without adding facts. |
| Process track | **IMPROVE** | Accurate but abstract. Fold it into an "engagement" chapter that answers what happens after you contact us, how we decide, and how we communicate, using only facts already in `content/agency.ts`. |
| Pricing overview | **KEEP** | Transparent prices are a strong trust signal; it belongs with the engagement chapter. |
| About / FounderNote principles | **IMPROVE** | Good principles, but a separate "About" block breaks the flow. Merge the principles into the engagement / trust story. |
| FAQ | **KEEP** | Objection handling plus FAQ schema. |
| Final CTA (poster headline + steps + form) | **IMPROVE** | Good structure. Make it continue the conversation: the visitor picks the gap that sounds like their business, which pre-fills the enquiry. |
| Contact form fields | **IMPROVE** | Missing *timeline*; "What do you need?" should read as the type of support; the message prompt should ask for the current challenge. Keep the delivery architecture as it is. |
| Scroll progress bar | **IMPROVE** | Replace on the homepage with a story rail (chapters, clickable) on large screens; keep the bar on other pages. |
| Text reveal, spotlight, count-up, parallax kit | **KEEP** | Use sparingly (one text reveal, spotlights on real interactive cards). |

## Inner pages
| Page | Verdict | Why |
| --- | --- | --- |
| Service pages (5) | **IMPROVE** | Distinct heroes and visuals are strong. CTAs should be contextual ("Talk through your website", etc.) and pre-select the matching service in the form. |
| Solutions | **IMPROVE** | The text-only hero gets the relocated `EnquiryJourney`. |
| Work | **KEEP** | Shares `ProjectShowcase`; gets the same approach framing. |
| About | **KEEP** | `ConnectedParts` already tells the "connected" story. |
| Pricing / Process | **IMPROVE** | Contextual CTAs; Process answers the "what happens after I contact you" questions. |
| Contact | **IMPROVE** | Benefits from the new form fields and the `?need=` pre-selection. |
| Privacy / Terms / 404 | **KEEP** | Functional, honest. |

## Copy worth preserving verbatim
- Problems: every quote and consequence line (`content/home.ts → problems`).
- "Most growth problems aren't marketing problems. They're connection problems." This becomes
  the spine of the new hero.
- Credibility footnotes (prices on the page, sourced results, clickable demos, built in your name).
- Patna Fashion summary and caveat (do not edit; see `case-study-integrity`).
