# Dev2Scale — Conversion map

**Commercial objective:** qualified enquiries. That means a business owner describing a real
challenge, the kind of help they want and a rough timeline, through the existing `/api/contact`
pipeline (Resend and/or webhook). Success is shown only when delivery is confirmed.

**Primary action (constant):** start a conversation about the business, via `/contact` or the
homepage form. The nav always carries it. **Secondary actions** exist only to move the visitor
to the next stage of the story.

## Visitor intents
| Intent | Arrives from | Needs to see first |
| --- | --- | --- |
| "My website isn't working" | search, referral | proof we understand conversion, not only design → Websites |
| "Enquiries slip through" | referral, WhatsApp share | the gap shown visually → the connected journey → Automation / AI |
| "Ads don't bring customers" | Meta/Google ad, search | spend tied to outcomes, the Patna Fashion case → Performance |
| "I don't know what to fix first" | word of mouth | the whole journey + "Not sure yet" in the form |
| Comparing agencies | shortlist | prices, process, ownership, real work |

## Visitor concerns → where each is answered
| Concern | Answered by | Mechanism |
| --- | --- | --- |
| "Do they get my kind of business?" | Hero sub-line, problem chapter (their own words) | Recognition, not claims |
| "Is this just another web/ads shop?" | Connected journey chapter | Every touchpoint shown, no single capability dominant |
| "Can they actually build it?" | Expertise chapter (artefacts + reasoning), demos | Demonstrated craft, labelled illustrations |
| "Have they done it for real?" | Proof chapter (Patna Fashion) | Real result with evidence level + caveat |
| "What will it cost?" | Engagement chapter (price sheet), `/pricing` | Published ranges, ad spend separate |
| "What happens if I contact them?" | Engagement chapter (first steps), final CTA steps | Concrete sequence: reply → call → written proposal |
| "Am I locked in?" | Trust statement, FAQ | Accounts and code in the client's name |
| "Is the form a black hole?" | Form notice/success logic | Honest disabled state; success only on confirmed delivery |

## Homepage chapter jobs
| # | Chapter | Visitor question | Objection removed | Trust signal | Understand | Next step (CTA) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero: "lost in the gaps" | "What do these people do?" | "Generic agency" | A specific point of view, a visual of the journey | Dev2Scale works on the whole customer journey | **Primary:** Discuss your business → `/contact`. Secondary: See where customers drop off → `#gaps` |
| 2 | Recognise: the gaps | "Do they understand my problem?" | "They don't know my business" | Real situations in the visitor's words | Their problem is a gap, not a lack of effort | None (keep momentum); scroll cue |
| 3 | Envision: the connected journey | "What would better look like?" | "I'd need five vendors" | One team across every touchpoint | Each gap has a specific fix; they connect | Contextual: the service link on each station |
| 4 | Expertise: built examples + demos | "Can they really build it?" | "Nice words, no craft" | Product-grade artefacts, interactive demos, our reasoning | How we think and what quality looks like | Try the demos (in place) |
| 5 | Proof: Patna Fashion + standards | "Have they delivered?" | "No track record" | Real result, evidence level, caveat, honesty standards | We report results honestly | Explore our work → `/work` |
| 6 | Engagement: how working together works + prices | "What happens next, what does it cost?" | Risk, cost, lock-in | Process with deliverables, 50/30/20, published prices, ownership | Low-risk first step | See full pricing → `/pricing` |
| 7 | FAQ | Remaining doubts | Edge objections | Straight answers | — | Ask a question → `/contact` |
| 8 | Act: talk it through | "Should I speak to them?" | Effort of explaining | Pick-your-gap starters, short form, honest delivery notice | Contacting is easy and specific | **Primary:** the form (pre-filled from the chosen gap) |

## CTA placement rules (applied)
- One primary CTA per viewport; the label always names the conversation: "Discuss your business",
  "Talk through your website" (service pages), "Plan a campaign like this" (proof).
- Service pages link to `/contact?need=<service>`, which pre-selects the support type.
- No "Contact us", "Learn more" or "Submit".

## Lead qualification (form)
| Field | Purpose | Required |
| --- | --- | --- |
| Name | who | yes |
| Business name | context | no |
| Email **or** phone/WhatsApp | reply channel | one of them |
| Type of support | routes the enquiry (Website, eCommerce, Automation/AI, Marketing, Not sure yet) | no |
| Timeline (**new**) | urgency / fit | no |
| Budget | fit | no |
| Current challenge (message) | the real problem, prompted with examples | yes |

That is 8 short fields with 3 required, and the two selects are one tap each. The
`conversion-optimization` skill is updated to match (it previously allowed at most 7 fields).
The homepage's gap starters pre-fill the challenge and the support type, so the visitor
edits rather than writes.

## Conversion opportunities not taken (deliberately)
- Exit-intent pop-ups, urgency timers, fake "spots left": they damage trust (brand skill).
- A chat widget: no staffed channel is configured. WhatsApp shows only if a number is configured.
- Lead magnets/downloads: no real asset exists yet; a placeholder would be fabricated value.
