# Dev2Scale — Case study content

This document explains how the portfolio is built and why. All live copy is in
`src/content/work.ts`, and each fact in it traces back to
`DEV2SCALE_EVIDENCE_INVENTORY.md`. When the copy changes, update this document too.

| Entry | Route | Status | Journey stages |
| --- | --- | --- | --- |
| Ghar Beyond, website | `/work/gharbeyond` | Client project | Visit → Enquire → Reply |
| Patna Fashion, Meta campaign | `/work/patna-fashion` | Client project | Discover → Enquire |
| Patna Fashion, AI call agent | `/work/patna-fashion#call-agent` | Client project. Capabilities are not published yet. | Enquire → Reply |
| AI receptionist | `/work/ai-receptionist-prototype` | **Prototype · demonstration** | Enquire → Reply → Record → Follow up |

Each entry also appears on the homepage. The homepage carries teasers only, which
link to the full case study:
- `home/ProofChapter`, after the connected journey and the expertise sections.
- `/work`, the editorial index.

The story order on the homepage is:
1. The gaps.
2. The machine that closes them.
3. Proof that we've closed them for real businesses.
4. The interactive demos.
5. The process.
6. Feedback, which renders only when permitted testimonials exist.
7. Final CTA.

---

## 1. Ghar Beyond — website

Narrative: context → challenge → what we built (a 5-screen walkthrough) → the same
journey on a phone → decisions → what it demonstrates → CTA.

| Section | What it proves | Why it matters to a prospect | Objection it handles | Next action |
| --- | --- | --- | --- | --- |
| Hero (live browser and phone frames, link to the live site) | The work exists and is live | "Can I see something real?" | "Agency portfolios are mockups" | Visit gharbeyond.com |
| Context / challenge | We start from how the business sells, not from a template | Their own enquiries are vague too | "Websites are just brochures" | Read on |
| Walkthrough (sticky crossfading browser, 5 real screens) | Every screen moves the visitor toward an enquiry | Shows the thinking behind each page | "Why pay for design?" | Scroll |
| Mobile trio | The journey works on the phone, where the traffic is | Most of their customers are mobile | "Will it work on phones?" | Scroll |
| Decisions | Choices are commercial: WhatsApp hand-off, honest prices, data files the owner can extend, a cheap stack | The site keeps working after we leave | "I'll be locked in / it'll cost a fortune to run" | Scroll |
| What it shows, plus the honesty box | We don't claim numbers nobody measured | Trust in everything else we say | "Agencies exaggerate" | **Discuss a website like this** → `/contact?need=websites` |
| Final CTA | One next step | — | — | "Need a website that presents your business professionally?" |

Lesson to carry into sales conversations: design for the enquiry, then connect it
to the channel the team already replies on.

## 2. Patna Fashion — Durga Puja Meta campaign

Narrative, following the brief's sections A–G:
- **A Context:** a menswear showroom at Traffic Chowk, Begusarai, in Durga Puja
  season.
- **B Challenge:** reach Begusarai, give a reason to choose this shop, and make
  calling effortless.
- **C Creative strategy (5 decisions):** the name and town first; one offer; the
  real shop and its stock; Hindi-English copy; calls as the result.
- **D Execution gallery:** the creatives are the visual focus. Phone numbers are
  redacted and the Meta placement preview is included.
- **E Outcome:** the required sentence, with the attribution note beside it.
  Verified account-level figures sit separately, with their caveat.
- **F Demonstrates.**
- **G CTA:** "Looking to make your advertising accountable to business outcomes?"

**Required wording (do not paraphrase):**
- "₹2 lakh+ in business-reported sales during the campaign period, alongside
  approximately ₹2,000 in Meta advertising spend."
- "Sales were reported by the business during the campaign period. The full amount
  has not been independently attributed to advertising."
- It is never called ROAS or "return". The page says why: walk-ins, regular
  customers and festive footfall were not separated from ad-driven sales.

| Section | What it proves | Objection it handles | Next action |
| --- | --- | --- | --- |
| Hero (creatives, qualified ₹2L+) | Real ads for a real shop | "Do they know small local businesses?" | Jump to the outcome |
| Strategy (with a sticky creative) | Creative decisions are reasoned, not decorative | "Ads are just boosting posts" | Scroll |
| Gallery | Execution quality | "Will it look cheap?" | Scroll |
| Outcome, "Read with care", verified figures | We separate what is reported from what is verified | "Those numbers are inflated" | Scroll |
| `#call-agent` bridge, "445 calls placed. Every one needs answering." | Leads to the next gap: answering | "Ads alone don't fix the business" | Watch the call workflow (prototype) |
| Final CTA | — | — | **Talk about your marketing** → `/contact?need=marketing` |

## 3. Patna Fashion — AI call agent

This entry has no verified capabilities, live date or call recording yet:
- `callAgent.status` stays `null`.
- `callAgent.capabilities` stays `[]`.
- The page shows only the problem, which is the verified 445 calls placed across
  the account, and a pending note saying details will be published once the owner
  confirms.

To publish more, see `DEV2SCALE_ASSET_REQUIREMENTS.md` §1. Nothing about how the
agent behaves may be written until then.

## 4. AI receptionist — workflow demonstration (prototype)

- **Source:** a recorded test call with a Vapi template assistant for a
  **fictional** primary-care clinic ("Wellness Partners").
  - The uploaded transcript was not a dental call.
  - The caller's name, date of birth and number are replaced with placeholders.
- **Dental material:** the dental rules on the page come from the receptionist
  configuration Dev2Scale wrote for a dental practice. The practice is not named.

The interactive `CallReplay` has four moments: understands → adapts → captures and
reads back → moves forward. Each moment shows quoted lines, a "why it matters"
insight, and the call record filling in. The final next actions describe what a
real build would do. The page never claims a booking was made. "What we'd fix"
admits the test said "reserved" with no live calendar.

| Section | What it proves | Objection it handles | Next action |
| --- | --- | --- | --- |
| Hero and replay | How an AI receptionist behaves, moment by moment | "AI on the phone sounds robotic / useless" | Step through the moments |
| The problem, with the journey strip | Missed calls are lost customers | "We already have a receptionist" | Scroll |
| Worked / we'd fix | We review the AI critically | "AI makes mistakes" | Scroll |
| Dental rules, "What this is — and isn't" | Safety rules: no diagnosis, emergencies first, hand-over when unsure | "Is it safe for a clinic?" | **See how it could support your customers** → `/contact?need=ai-systems` |

## Labelling rules used throughout

- `StatusTag` shows either "Client project" (solid) or "Prototype ·
  demonstration" (dashed). A prototype is never given the client-project style.
- Figures carry an `evidence` value of `verified`, `client-reported` or
  `estimate`, plus a plain-language note.
- Screenshots carry a caption that says what was cropped or redacted.
