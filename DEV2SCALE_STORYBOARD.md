# Dev2Scale — Homepage storyboard

> Superseded in December 2026 by the homepage clarity refactor. The rules in force are in
> `CLAUDE.md` (Direction) and the section map in `DEV2SCALE_DESIGN_SYSTEM.md`. Kept as history.

**Story logic:** Understand → Recognise → Envision → Trust → Act.
**Point of view (the spine):** businesses rarely lose customers for lack of effort. They lose
them *in the gaps* between the ad, the website, the reply, the hand-off and the follow-up.
Dev2Scale designs, builds and runs that whole journey as one connected system.

## The visual thread: the customer journey line
One motif carries the page and changes meaning as the visitor scrolls (the Polarein principle of
one persistent visual; our own form):

```
Discover ── First look ── Enquiry ── Reply ── Hand-off ── Follow-up ── Customer
         ↓gap        ↓gap       ↓gap     ↓gap        ↓gap          ↓gap
```
- **Hero:** the line with customers (dots) flowing along it, and some *falling out* at each gap.
  It is the headline, visualised.
- **Recognise:** the same line pinned; one gap at a time lights up and the visitor's own words
  appear beside it.
- **Envision:** the line becomes solid. Each touchpoint opens into the screen that closes the gap
  and the capabilities involved: web, UX, integrations, automation, marketing, analytics.
- **Act:** the gaps return as choices ("Which one sounds like you?") that start the enquiry.

Gap ↔ touchpoint mapping (copy from `content/home.ts → problems`, unchanged):

| Between | Gap | Visitor's words |
| --- | --- | --- |
| Discover → First look | Marketing you can't measure | "We boost posts every month…" |
| First look → Enquiry | An outdated website | "We send people to our Instagram…" |
| Enquiry → Reply | Missed enquiries | "Calls after 7pm just ring out…" |
| Reply → Hand-off | Disconnected tools | "The website, WhatsApp and our CRM don't talk…" |
| Hand-off → Follow-up | Manual, repetitive work | "Someone spends every morning copying leads…" |
| Follow-up → Customer | Poor lead follow-up | "We reply once. If they don't answer, that's it." |

## Motion language
- Curves: `EASE_CLEAN (0.16,1,0.3,1)` for entrances and settles; `(0.65,0,0.35,1)` in-out only
  for things that travel and stop (tokens, pinned progress). No bounce.
- Durations: micro 200–300 ms · element entrances 450–700 ms · scroll-linked = reader's speed.
- One moving idea per viewport. Headlines are never invisible (mask reveals and dim→bright only).
- Reduced motion: pinned scenes become stacked static layouts; flows show their final state.
- Mobile: no pinning and no continuous loops beyond the hero line (which pauses off-screen).

---

## Chapter 1 — Understand (hero) · night
- **Mindset:** "Who is this, and is it for a business like mine?"
- **Message:** *Most businesses don't lose customers to competitors. They lose them in the gaps.*
  Sub: what Dev2Scale does across the whole journey (website, systems, marketing) as one team.
- **Visual:** a poster headline plus the journey line across the bottom of the hero, with
  customer dots flowing and leaking at the six gaps.
- **Animation:** headline lines rise through masks (stagger 110 ms); the line draws left→right
  (700 ms); dots start flowing; leaks fall under gravity-like easing; it loops quietly and
  pauses when off-screen.
- **CTA:** primary "Discuss your business" → `/contact`; secondary "See where customers drop
  off" → `#gaps`.
- **Transition:** the night surface ends in a shallow arc that lifts away as the light chapter
  scrolls in.

## Chapter 2 — Recognise (the gaps) · canvas
- **Mindset:** "Do they understand my problem?"
- **Message:** the six gaps, each in the visitor's own words, plus the cost.
- **Visual:** desktop pins the journey line at the top; a large quote stage below. Mobile shows
  a stacked list, each item with a mini line marking where the gap sits.
- **Animation:** scroll moves a highlight to the next gap; the line segment turns into a broken,
  warning-coloured dash; the quote cross-fades with a 24 px rise. A counter "Gap 3 of 6".
- **CTA:** none. Momentum matters more; the last frame reads "Every gap has a fix. Here's the
  whole journey, connected."
- **Transition:** an arc of night rises into the next chapter.

## Chapter 3 — Envision (the connected journey) · night
- **Mindset:** "What would better look like? Do I need five vendors?"
- **Message:** *Close the gaps and the journey becomes one system.* No single capability leads.
- **Visual:** the existing pinned Conversion Machine, re-cast. Stations are the touchpoints; each
  shows the screen that closes its gap (ad → page → instant reply → CRM → booked + traced),
  the gap it closes, and the capabilities involved.
- **Animation:** scroll drives a lead token along the solid line; stations tick off; the screen
  swaps with a 450 ms rise. The heading reveals word by word.
- **CTA:** a contextual service link per station.
- **Transition:** the line "settles" and the next chapter opens on light.

## Chapter 4 — Trust I: what it looks like built (expertise) · canvas → demos · night
- **Mindset:** "Nice story. Can they actually build it?"
- **Message:** *We think in journeys and build in details.* Product-grade artefacts, each with
  the decisions behind it.
- **Visual:** an artefact switcher (Website · Store · Workflow · AI receptionist · Campaign). The
  visual is on one side and "How we think about it" (three decisions) on the other, with
  capability tags.
- **Animation:** tab change = visual swaps (clip/rise, 450 ms) and the notes stagger in (60 ms);
  keyboard-operable tabs.
- **Then:** "Try it yourself": the four interactive demos (night).
- **CTA:** inside the demos, the existing "How we build this" links.

## Chapter 5 — Trust II: proof · canvas
- **Mindset:** "Have they done it for real?"
- **Message:** real work, shown with its context. Patna Fashion: the problem (bring local
  customers in), what we did, what's known (₹2L+, client-reported, attribution not isolated).
- **Visual:** the `ProjectShowcase` poster, followed by the "what you can check before you call
  us" statement (four checkable promises with footnotes).
- **Animation:** count-up on the real figure; footnotes stagger.
- **CTA:** "Explore our work" → `/work`; "Plan a campaign like this" → `/contact?need=…`.

## Chapter 6 — Trust III: working together · paper
- **Mindset:** "What happens if I get in touch? What will it cost? What's the risk?"
- **Message:** *No surprises.* Concrete first steps, decision-making, communication, payments.
- **Visual:** a horizontal "first weeks" timeline (reply → free consultation → written proposal
  → staged build with approvals → launch + hand-over), then the price sheet and ground rules
  (you own everything, prices are published, 50/30/20, ad spend separate).
- **Animation:** a timeline line draws as it enters; steps stagger.
- **CTA:** "See full pricing" → `/pricing`.

## Chapter 7 — FAQ · canvas
Unchanged content; objection handling + FAQ schema.

## Chapter 8 — Act · night
- **Mindset:** "I should speak to them about my business."
- **Message:** *Which gap sounds like your business?* Start there.
- **Visual:** the six gaps as selectable chips (plus "Not sure — help me find it"). Choosing one
  pre-fills the form's challenge and support type. The form sits beside it with the honest
  delivery state.
- **Animation:** chip select = 200 ms state change; the form field highlights briefly when filled.
- **CTA:** the form (primary). Alternatives: WhatsApp / booking only if configured.

## Persistent elements
- **Story rail** (xl+): five dots at the left edge (Understand · Recognise · Envision · Trust ·
  Act), the active one labelled, all clickable. It replaces the scroll bar on the homepage.
- **Navbar:** condenses into a floating bar after the hero; the primary CTA is always visible.
