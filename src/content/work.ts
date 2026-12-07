/**
 * Portfolio content: real client work and clearly labelled prototypes.
 *
 * Every fact here is traceable to DEV2SCALE_EVIDENCE_INVENTORY.md. Rules
 * (see .claude/skills/case-study-integrity):
 * - Client projects and prototypes carry different `status` values and are
 *   never presented with the same weight.
 * - Numbers carry their source (`evidence`) and a plain-language note.
 * - Empty arrays / null fields render nothing — never fill them with guesses.
 */
import type { Evidence } from "@/content/agency";

export type ProjectStatus = "client-project" | "prototype";

export const statusLabels: Record<ProjectStatus, string> = {
  "client-project": "Client project",
  prototype: "Prototype · demonstration",
};

export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface Figure {
  value: string;
  label: string;
  evidence: Evidence;
  note: string;
}

export interface ProjectSummary {
  slug: string;
  href: string;
  client: string;
  /** Portfolio category, e.g. "Website development". */
  category: string;
  status: ProjectStatus;
  headline: string;
  dek: string;
  /** Journey touchpoints (content/journey.ts) this work strengthens. */
  touchpoints: string[];
  capabilities: string[];
  cta: { label: string; href: string };
}

/* -------------------------------------------------------------------------- */
/* GharBeyond                                                                 */
/* -------------------------------------------------------------------------- */

const gb = (name: string) => `/images/work/gharbeyond/${name}.webp`;
const DESKTOP = { width: 2160, height: 1350 };
const MOBILE = { width: 780, height: 1688 };

export const gharbeyond = {
  summary: {
    slug: "gharbeyond",
    href: "/work/gharbeyond",
    client: "Ghar Beyond",
    category: "Website design & development",
    status: "client-project",
    headline: "A travel agency website that turns browsing into a planned enquiry.",
    dek: "We designed and built gharbeyond.com for a travel agency in Begusarai, Bihar — destinations, packages with prices and itineraries, and a trip planner that sends a complete enquiry straight to the agency’s WhatsApp.",
    touchpoints: ["Visit", "Enquire", "Reply"],
    capabilities: ["Website design", "Front-end development", "Content structure", "WhatsApp enquiry flow", "Launch on Vercel"],
    cta: { label: "Discuss a website like this", href: "/contact?need=websites" },
  } satisfies ProjectSummary,
  liveUrl: "https://gharbeyond.com",
  facts: [
    { label: "Client", value: "Ghar Beyond, travel agency · Begusarai, Bihar" },
    { label: "What we did", value: "Design, development and launch" },
    { label: "Built with", value: "HTML, CSS and vanilla JavaScript · hosted on Vercel" },
    { label: "Live", value: "gharbeyond.com" },
  ],
  hero: {
    desktop: { src: gb("home-desktop"), alt: "Ghar Beyond homepage: the headline “More than a trip, it’s a feeling” over a Himalayan sunrise, with Plan Your Trip and Explore Destinations buttons.", ...DESKTOP },
    mobile: { src: gb("home-mobile"), alt: "Ghar Beyond homepage on a phone.", ...MOBILE },
  },
  context:
    "Ghar Beyond is a travel agency in Begusarai, Bihar. It plans holidays across India and nearby — Sikkim, Darjeeling, Kashmir, the North East, Andaman, Nepal and Bhutan — and handles the practical side too: hotels, flights, trains, transfers, visas and insurance.",
  challenge: [
    "Travellers shop around before they talk to anyone. They want to see where they could go, roughly what it costs and what a day on the trip looks like.",
    "When they do get in touch, a vague “send details” message starts a long back-and-forth before the agency even knows the destination, dates, group size or budget.",
    "So the website had to do two jobs: make the trips feel worth taking, and make the first message an enquiry the agency can actually quote on.",
  ],
  /** The walkthrough: one real screen per step of the visitor's journey. */
  walkthrough: [
    {
      id: "home",
      stage: "Discover",
      title: "A homepage that sells the feeling first",
      body: "Full-bleed photography, a bilingual line — “जहाँ से हर सफ़र शुरू होता है” — and two clear next steps: plan a trip or explore destinations.",
      shot: { src: gb("home-desktop"), alt: "Ghar Beyond homepage hero.", ...DESKTOP },
    },
    {
      id: "destinations",
      stage: "Visit",
      title: "11 destinations, each with a starting price",
      body: "Every destination card shows region, trip length and a “starts from” price, so visitors can shortlist before they ask. Filters narrow the list by type of trip.",
      shot: { src: gb("destinations-desktop"), alt: "Destinations page: cards for Sikkim, Darjeeling and Kashmir with regions, nights and starting prices.", ...DESKTOP },
    },
    {
      id: "packages",
      stage: "Visit",
      title: "8 ready-made packages to start from",
      body: "Packages answer the questions people ask first — where, how long, from how much — and invite customisation rather than a fixed checkout.",
      shot: { src: gb("packages-desktop"), alt: "Packages page: Sikkim Himalayan Escape, Darjeeling & Sikkim Explorer and Kashmir Valley Escape with prices.", ...DESKTOP },
    },
    {
      id: "package",
      stage: "Visit",
      title: "Package pages that answer the next questions",
      body: "Highlights, a day-by-day itinerary, what’s included and what isn’t, an FAQ — and pricing stated honestly: confirmed for your dates before you book.",
      shot: { src: gb("package-itinerary-desktop"), alt: "Sikkim package page: highlights, day-by-day itinerary and a price card with Plan This Trip and Chat on WhatsApp buttons.", ...DESKTOP },
    },
    {
      id: "planner",
      stage: "Enquire",
      title: "A planner that writes the enquiry for them",
      body: "Nine fields — destination, date, travellers, trip type, budget, requirements — become one structured WhatsApp message. The agency gets everything it needs to reply with a plan, not a question.",
      shot: { src: gb("planner-desktop"), alt: "Plan Your Trip page: a form with name, mobile, email, destination, travel date, travellers, trip type, budget and special requirements, sending to WhatsApp.", ...DESKTOP },
    },
  ],
  mobile: [
    { src: gb("home-mobile"), alt: "Ghar Beyond homepage on a phone.", ...MOBILE, caption: "Homepage" },
    { src: gb("packages-mobile"), alt: "Package card on a phone: Sikkim Himalayan Escape, from ₹15,999.", ...MOBILE, caption: "Packages" },
    { src: gb("planner-mobile"), alt: "Trip planner form on a phone.", ...MOBILE, caption: "Trip planner" },
  ] satisfies Shot[],
  decisions: [
    {
      title: "Enquiries go where the agency already replies",
      body: "The planner hands off to WhatsApp — the channel the team works in all day — with every answer pre-filled. Arriving from a destination page pre-selects that destination.",
    },
    {
      title: "Prices shown, with the honest caveat",
      body: "“Starts from” figures on every card help visitors self-qualify; each package says pricing is confirmed for the traveller’s dates, so nobody feels baited.",
    },
    {
      title: "Content the agency can extend",
      body: "Destinations and packages live in two data files. Adding a trip is one new entry and an image — no rebuild of the design.",
    },
    {
      title: "Fast, simple, cheap to run",
      body: "A static multi-page site with no framework and no build step, hosted on Vercel, with page titles, a sitemap and robots file for search.",
    },
  ],
  demonstrates: [
    "We design for the enquiry, not just the homepage: the site is built around the moment a visitor decides to ask.",
    "We connect the website to how the business actually replies — here, WhatsApp.",
    "We ship complete, launched work that the client can keep updating.",
  ],
  honesty:
    "We don’t publish traffic, enquiry or booking numbers for this site — none have been measured and shared with us. What you see is the work itself, live at gharbeyond.com.",
};

/* -------------------------------------------------------------------------- */
/* Patna Fashion — Meta campaign                                              */
/* -------------------------------------------------------------------------- */

const pf = (name: string) => `/images/work/patna-fashion/${name}.webp`;

export const patnaFashion = {
  summary: {
    slug: "patna-fashion",
    href: "/work/patna-fashion",
    client: "Patna Fashion",
    category: "Performance marketing · Meta Ads",
    status: "client-project",
    headline: "A festive-season campaign for a menswear showroom, built to make the phone ring.",
    dek: "Meta “Call now” ads for a men’s fashion showroom in Begusarai during the Durga Puja season — real stock, one clear offer, and calls as the measure.",
    touchpoints: ["Discover", "Enquire"],
    capabilities: ["Campaign strategy", "Creative direction", "Meta Ads setup", "Call-focused optimisation"],
    cta: { label: "Talk about your marketing", href: "/contact?need=marketing" },
  } satisfies ProjectSummary,
  /** Business-reported outcome — always shown with `attributionNote`. */
  outcome: [
    {
      value: "₹2L+",
      label: "in sales during the campaign period",
      evidence: "client-reported",
      note: "Reported by the business for the campaign period.",
    },
    {
      value: "≈ ₹2,000",
      label: "Meta advertising spend",
      evidence: "client-reported",
      note: "Approximate spend for the Durga Puja campaign.",
    },
  ] satisfies Figure[],
  outcomeSentence:
    "₹2 lakh+ in business-reported sales during the campaign period, alongside approximately ₹2,000 in Meta advertising spend.",
  attributionNote:
    "Sales were reported by the business during the campaign period. The full amount has not been independently attributed to advertising.",
  /** Ads Manager, all campaigns with delivery in the account. Verified from a screenshot. */
  account: {
    period: "7 Nov 2023 – 7 Dec 2026",
    figures: [
      { value: "445", label: "calls placed from ads", evidence: "verified", note: "Meta counts a tap on the ad’s Call button as a call placed." },
      { value: "₹21.94", label: "average cost per call placed", evidence: "verified", note: "Across all 11 campaigns." },
      { value: "11", label: "campaigns with delivery", evidence: "verified", note: "Festive, wedding-season, lead and hiring campaigns." },
    ] satisfies Figure[],
    caveat:
      "These are the ad account’s totals across every campaign in that period — not the Durga Puja campaign alone. A call placed is a customer starting a call; it isn’t an answered call or a sale.",
    shot: {
      src: pf("ads-manager-campaigns"),
      alt: "Meta Ads Manager, Patna Fashion account, campaigns view for 7 Nov 2023 – 7 Dec 2026: campaign rows optimised for calls placed, totalling 445 calls at ₹21.94 per call and ₹9,762.98 spent across 11 campaigns.",
      width: 1776,
      height: 600,
      caption: "Meta Ads Manager — campaigns view. Cropped; numbers unedited. Account ID removed.",
    } satisfies Shot,
  },
  context:
    "Patna Fashion is a men’s fashion showroom at Traffic Chowk in Begusarai, Bihar — shirts, trousers, ethnic and wedding wear. Durga Puja is one of the year’s biggest shopping moments: families buy new clothes, and every shop in town is competing for the same footfall.",
  challenge: [
    "Get the showroom’s festive collection in front of people in Begusarai — not just anywhere in Bihar.",
    "Give them a concrete reason to choose this shop over the one next door.",
    "Make the next step effortless: a call, not a form or a website visit.",
  ],
  strategy: [
    {
      title: "Name and town, first",
      body: "Every creative opens with “PATNA FASHION · BEGUSARAI” in heavy type. Local shoppers recognise the shop before they read anything else.",
    },
    {
      title: "One offer, impossible to miss",
      body: "“Buy 2 Get 1 Free” takes up half the frame. No list of discounts — one reason to visit.",
    },
    {
      title: "Real shop, real stock",
      body: "Filmed inside the showroom: the actual shirts on the counter, the actual sherwanis on the rail. No stock photography.",
    },
    {
      title: "Spoken like the town",
      body: "Hindi-English copy — “बेगूसराय वालों! Men’s Shopping का धमाकेदार ऑफर आ गया है!” — and the store address on screen.",
    },
    {
      title: "Calls as the result",
      body: "A call bar on the creative and a “Call now” button. Campaigns are optimised for calls placed, so the measure matches what the shop wants: people asking.",
    },
  ],
  creatives: [
    {
      src: pf("creative-buy-2-get-1"),
      alt: "Patna Fashion festive creative: “PATNA FASHION BEGUSARAI — BUY 2 GET 1 FREE” over boxed shirts in the showroom, with the store address. Phone number redacted.",
      width: 900,
      height: 1600,
      caption: "Festive offer creative (Reels and Stories). Phone number redacted.",
    },
    {
      src: pf("creative-wedding-season"),
      alt: "Patna Fashion wedding-season creative: “PATNA FASHION BEGUSARAI” above sherwanis in the showroom. Phone number redacted.",
      width: 720,
      height: 1280,
      caption: "Wedding-season variation, run later in the year. Phone number redacted.",
    },
  ] satisfies Shot[],
  placements: {
    src: pf("ad-preview-placements"),
    alt: "Meta ad preview of two live placements: an Instagram feed ad with a Call now link and a Reels ad with a Call now button and the caption “बेगूसराय वालों! Men's Shopping का धमाकेदार ऑफर आ गया है!”. Phone numbers redacted.",
    width: 596,
    height: 524,
    caption: "Meta ad preview — feed and Reels placements. Phone numbers redacted.",
  } satisfies Shot,
  demonstrates: [
    "We start from the business moment — a festival, a local audience, a shop that sells in person.",
    "We make creative that a local customer recognises in a second, from material the business already has.",
    "We pick a measure that matches the commercial goal, and we tell you exactly what a number does and doesn’t prove.",
  ],
};

/* -------------------------------------------------------------------------- */
/* Patna Fashion — AI call agent                                              */
/* -------------------------------------------------------------------------- */

/**
 * Only what is verified. Status and capabilities are deliberately empty until
 * the implementation, a call log and the owner's permission are on file
 * (DEV2SCALE_ASSET_REQUIREMENTS.md §1). Empty arrays render nothing.
 */
export const callAgent = {
  summary: {
    slug: "patna-fashion-call-agent",
    href: "/work/patna-fashion#call-agent",
    client: "Patna Fashion",
    category: "AI voice agent",
    status: "client-project",
    headline: "When the ads work, the phone rings. Someone has to answer.",
    dek: "Patna Fashion’s ads are built to produce calls — 445 calls placed across the account. We built an AI call agent for the showroom, designed for exactly that moment: a customer calling while the counter is busy.",
    touchpoints: ["Enquire", "Reply"],
    capabilities: ["Voice agent design", "Call handling"],
    cta: { label: "Explore what we can build", href: "/contact?need=ai-systems" },
  } satisfies ProjectSummary,
  /** e.g. "Live on the showroom number since …" — null until confirmed. */
  status: null as string | null,
  /** Verified capabilities only. */
  capabilities: [] as string[],
  pendingNote:
    "We’ll publish what the agent handles, how it hands over to staff, and a real call — with the customer’s details removed — once the owner has confirmed what we can share.",
};

/* -------------------------------------------------------------------------- */
/* AI receptionist — clinic workflow prototype                                */
/* -------------------------------------------------------------------------- */

export type Speaker = "caller" | "agent";

export interface CallLine {
  speaker: Speaker;
  text: string;
}

export interface CallMoment {
  id: string;
  step: string;
  title: string;
  insight: string;
  lines: CallLine[];
  /** Fields that become known at this moment. */
  captured: { label: string; value: string; confirmed?: boolean }[];
}

/**
 * Lines are quoted from a recorded test call with a template assistant for a
 * fictional clinic ("Wellness Partners", primary care). Trimmed for length;
 * the caller's real name, date of birth and number are replaced with
 * placeholders. No line is invented.
 */
export const receptionist = {
  summary: {
    slug: "ai-receptionist-prototype",
    href: "/work/ai-receptionist-prototype",
    client: "Clinic front desk",
    category: "AI receptionist",
    status: "prototype",
    headline: "What an AI receptionist does with one phone call — moment by moment.",
    dek: "A workflow demonstration built from a recorded test call, plus the configuration we wrote for a dental practice. Not a client deployment.",
    touchpoints: ["Enquire", "Reply", "Record", "Follow up"],
    capabilities: ["Voice agent design", "Conversation design", "Data capture", "Escalation rules"],
    cta: { label: "See how it could support your customers", href: "/contact?need=ai-systems" },
  } satisfies ProjectSummary,
  source:
    "Built from a recorded test call with a template voice assistant for a fictional clinic, run on Vapi. Lines are quoted from the transcript and trimmed; the caller’s personal details are replaced with placeholders. This was a test: no real appointment or reminder was created.",
  moments: [
    {
      id: "intent",
      step: "01 · Understands",
      title: "It works out what the caller needs",
      insight: "The caller is vague. The assistant offers concrete options instead of making them guess the right words.",
      lines: [
        { speaker: "agent", text: "Thank you for calling Wellness Partners. This is Riley, your scheduling assistant. May I help you today?" },
        { speaker: "caller", text: "I wanted to book an appointment for myself." },
        { speaker: "agent", text: "I’d be happy to help you with scheduling. … What type of appointment are you looking to schedule today? For example, is this for a primary care visit? A specialist consultation, diagnostic testing, or something else?" },
        { speaker: "caller", text: "It’s just a primary care visit." },
      ],
      captured: [{ label: "Reason for call", value: "Book an appointment — primary care visit" }],
    },
    {
      id: "urgency",
      step: "02 · Adapts",
      title: "It picks up urgency and new-patient status",
      insight: "“I’m in a hurry” changes the goal to the first available slot — and it checks whether this is a first visit, which changes what happens next.",
      lines: [
        { speaker: "caller", text: "Actually, I’m in a hurry. So I would like to have the first available appointment." },
        { speaker: "agent", text: "Understood. You’d like the first available primary care appointment? Have you visited our clinic before? Or will this be your first appointment with us?" },
        { speaker: "caller", text: "This is the first appointment." },
      ],
      captured: [
        { label: "Preference", value: "First available slot" },
        { label: "Patient", value: "New patient" },
      ],
    },
    {
      id: "capture",
      step: "03 · Captures",
      title: "It collects details — and reads them back",
      insight: "Names and numbers are easy to mishear on a call. Reading them back before moving on is what makes the record usable.",
      lines: [
        { speaker: "agent", text: "I’ll need to collect some basic information to get you set up. Could I have your full name, date of birth, and a phone number where we can reach you?" },
        { speaker: "caller", text: "[name], [date of birth], [phone number]." },
        { speaker: "agent", text: "Just to confirm, your full name is [name], your date of birth is [date of birth], and your phone number is [phone number]. Is that all correct?" },
        { speaker: "caller", text: "Yeah." },
      ],
      captured: [
        { label: "Name", value: "Captured", confirmed: true },
        { label: "Date of birth", value: "Captured", confirmed: true },
        { label: "Phone", value: "Captured", confirmed: true },
      ],
    },
    {
      id: "next",
      step: "04 · Moves forward",
      title: "It ends with a next step, not a dead end",
      insight: "Two concrete options, one choice, clear instructions for a first visit — and the caller asks for a reminder call, which becomes a follow-up task.",
      lines: [
        { speaker: "agent", text: "I see we have an opening on Thursday, June thirteenth at 10 AM. Or Friday, June fourteenth at 9:30 AM. Would either of those times work for you?" },
        { speaker: "caller", text: "Could go for Friday." },
        { speaker: "agent", text: "Since this is your first visit, please arrive 20 minutes early to complete new patient forms. Be sure to bring your insurance card, a photo ID, and a list of any current medication." },
        { speaker: "caller", text: "Just give me a reminder call before the meeting." },
      ],
      captured: [
        { label: "Chosen slot", value: "Friday, 9:30 AM" },
        { label: "Follow-up", value: "Reminder call requested" },
      ],
    },
  ] satisfies CallMoment[],
  /** What the record looks like at the end — and what a real build does next. */
  nextActions: [
    { label: "Appointment request ready for the front desk to confirm", detail: "Or booked directly, if the assistant is connected to the practice calendar." },
    { label: "Reminder call scheduled before the visit", detail: "The caller asked for it; a real build turns that into a follow-up task." },
    { label: "Call summary saved", detail: "Reason, patient type, contact details and chosen slot — in the sheet, CRM or WhatsApp the team already uses." },
  ],
  lessons: {
    worked: [
      "Turned a vague request into a specific appointment type by offering options.",
      "Read every detail back before relying on it.",
      "Ended with a choice of two slots and clear first-visit instructions.",
    ],
    fixed: [
      "It asked for name, date of birth and phone in one breath. Our dental configuration asks one question at a time.",
      "It repeated a question after a one-word answer. Short spoken turns and a clear script order prevent that.",
      "It said “reserved” in a test with no live calendar. In a client build it either books for real or says the team will confirm.",
    ],
  },
  /** From the receptionist configuration Dev2Scale wrote for a dental practice. */
  dentalRules: [
    { title: "One question at a time", body: "Short spoken turns — one or two sentences — then stop and listen." },
    { title: "Spell it back", body: "Names letter by letter, phone numbers digit by digit, emails character by character. Corrections are repeated once more." },
    { title: "Summarise before booking", body: "Name, phone, email, date, time and reason, confirmed in one final summary." },
    { title: "Emergencies first", body: "Life-threatening symptoms → call emergency services now. Toothache, broken tooth or abscess → the earliest emergency appointment." },
    { title: "Never diagnose", body: "No diagnoses, no medication advice, no promised outcomes — “the best next step is having the dentist take a look.”" },
    { title: "Hand over when unsure", body: "Insurance is never guaranteed, and anything the assistant can’t answer accurately goes to the office team." },
  ],
};

/* -------------------------------------------------------------------------- */

export const portfolio: ProjectSummary[] = [
  gharbeyond.summary,
  patnaFashion.summary,
  callAgent.summary,
  receptionist.summary,
];
