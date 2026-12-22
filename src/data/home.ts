/**
 * Homepage copy and shared marketing content (problems, industries, FAQs).
 * Every statement here must satisfy the claims policy in
 * .claude/skills/dev2scale-brand/SKILL.md.
 */

import type { PillarId } from "@/data/agency";

export interface FaqItem {
  question: string;
  answer: string;
}

export const heroContent = {
  eyebrow: "Websites · Systems · Marketing",
  /** Point of view, rendered as masked lines; the last line is the muted clause. */
  headline: ["Good businesses", "lose customers", "in the gaps."],
  intro:
    "Between the ad and the website. The enquiry and the reply. The follow-up and the sale. We design the website, systems and marketing of growing brands and businesses as one connected journey — so the customers you’ve earned don’t slip away.",
  secondaryCta: { label: "See where customers drop off", href: "#gaps" },
  audience: "For D2C brands, growing SMEs and ambitious service firms, in India and beyond.",
};

/** Honest credibility: things a visitor can check for themselves. */
export const credibilityPoints = [
  {
    phrase: "Scope & investment agreed in writing before anything starts.",
    title: "Scope & investment in writing",
    body: "A written proposal, fixed milestones and zero hidden fees. Third-party accounts sit in your name.",
    href: "/process",
    link: "How we agree scope",
  },
  {
    phrase: "Results come with their source.",
    title: "Real work, with context",
    body: "Results are shown with their source and caveats — never as round, unexplained numbers.",
    href: "/work",
    link: "See our work",
  },
  {
    phrase: "Demos you can click through.",
    title: "Demos you can try",
    body: "Click through working demonstrations of the automations we build.",
    href: "/solutions",
    link: "Try the demos",
  },
  {
    phrase: "Everything is built in your name.",
    title: "You own what we build",
    body: "Domains, ad accounts, code and workflow tools sit in your name — not ours.",
    href: "/process#ownership",
    link: "See the hand-over list",
  },
];

/** Technologies we build with — listed as tools, not as partnerships. */
export const toolset = [
  "Next.js",
  "React",
  "Shopify",
  "WhatsApp Business",
  "n8n",
  "OpenAI",
  "Meta Ads",
  "Google Ads",
  "HubSpot",
  "Google Sheets",
  "Calendly",
  "Twilio",
];

export interface Problem {
  title: string;
  quote: string;
  cost: string;
  fix: PillarId;
}

export const problems: Problem[] = [
  {
    title: "An outdated website",
    quote: "“We send people to our Instagram because the website is embarrassing.”",
    cost: "Visitors judge the business before they ever speak to you.",
    fix: "build",
  },
  {
    title: "Missed enquiries",
    quote: "“Calls after 7pm just ring out. Weekends are worse.”",
    cost: "The customer moves on to whoever answers first.",
    fix: "automate",
  },
  {
    title: "Manual, repetitive work",
    quote: "“Someone spends every morning copying leads into a sheet.”",
    cost: "Skilled people doing data entry instead of selling.",
    fix: "automate",
  },
  {
    title: "Disconnected tools",
    quote: "“The website, WhatsApp and our CRM don’t talk to each other.”",
    cost: "Leads fall between systems and nobody owns them.",
    fix: "automate",
  },
  {
    title: "Poor lead follow-up",
    quote: "“We reply once. If they don’t answer, that’s it.”",
    cost: "Interested buyers go quiet and never hear from you again.",
    fix: "automate",
  },
  {
    title: "Marketing you can’t measure",
    quote: "“We boost posts every month. I couldn’t tell you what it brings in.”",
    cost: "Budget keeps going out with no link to enquiries or sales.",
    fix: "grow",
  },
];

/**
 * Chapter 4 — what we make, and the decisions behind each. Approach
 * statements only: no results, no clients. `slug` links the service page.
 */
export interface Artefact {
  id: "website" | "store" | "workflow" | "receptionist" | "campaign";
  tab: string;
  slug: "websites" | "ecommerce" | "automation" | "ai-systems" | "performance-marketing";
  closes: string;
  thinking: string[];
  craft: string[];
}

export const artefacts: Artefact[] = [
  {
    id: "website",
    tab: "Website",
    slug: "websites",
    closes: "Visitors who never enquire",
    thinking: [
      "Every page has one job and one next step — call, book or WhatsApp.",
      "Designed for the phone first, because that’s where ad and Instagram traffic lands.",
      "Tracking is set up at launch, so the marketing can be measured later.",
    ],
    craft: ["UX & copy", "Next.js", "Analytics"],
  },
  {
    id: "store",
    tab: "Online store",
    slug: "ecommerce",
    closes: "Carts that never check out",
    thinking: [
      "Product pages answer what stops a purchase: size, delivery, returns.",
      "Checkout stays short, with WhatsApp for questions before buying.",
      "Abandoned carts are followed up automatically.",
    ],
    craft: ["Shopify", "Product pages", "Cart recovery"],
  },
  {
    id: "workflow",
    tab: "Workflow",
    slug: "automation",
    closes: "Leads copied by hand, or not at all",
    thinking: [
      "We map how the work happens today before automating any of it.",
      "A person stays in the loop wherever judgement is needed.",
      "Every run is logged, so you can see what happened and why.",
    ],
    craft: ["n8n", "CRM", "WhatsApp"],
  },
  {
    id: "receptionist",
    tab: "AI receptionist",
    slug: "ai-systems",
    closes: "Calls that ring out",
    thinking: [
      "It answers what your team would answer — and hands over when it can’t.",
      "Each conversation ends in a booking, a lead or an alert, not just a transcript.",
      "Transcripts, summaries and outcomes are recorded so nothing is lost.",
    ],
    craft: ["Voice & chat", "Booking", "Hand-off"],
  },
  {
    id: "campaign",
    tab: "Campaign",
    slug: "performance-marketing",
    closes: "Ad spend you can’t trace",
    thinking: [
      "Campaigns are judged on enquiries and sales, not clicks.",
      "Creative is tested in small batches; budget moves to what works.",
      "Monthly reporting in plain language, from an ad account you own.",
    ],
    craft: ["Meta Ads", "Google Ads", "Reporting"],
  },
];

export interface Industry {
  name: string;
  need: string;
  typical: string[];
}

export const industries: Industry[] = [
  {
    name: "D2C & eCommerce brands",
    need: "A store that converts, and campaigns measured on sales.",
    typical: ["Store build", "Abandoned-cart follow-up", "Performance campaigns"],
  },
  {
    name: "Growing SMEs",
    need: "Sales, operations and marketing that keep up as enquiries climb.",
    typical: ["CRM and workflow automation", "Conversion-focused website", "Lead generation"],
  },
  {
    name: "Professional & service firms",
    need: "Credibility up front, qualified consultations booked, and follow-ups that don’t rely on memory.",
    typical: ["Authority website", "Lead qualification", "Booking and follow-up flows"],
  },
  {
    name: "Retail & wholesale",
    need: "Footfall, repeat buyers and bulk enquiries handled quickly.",
    typical: ["Catalogue website", "WhatsApp enquiry flows", "Local Meta campaigns"],
  },
  {
    name: "Startups",
    need: "Launch fast, learn what converts, automate before hiring.",
    typical: ["Landing pages", "Web app MVPs", "n8n operations"],
  },
  {
    name: "Local showrooms & clinics",
    need: "Found on Google, easy to call, never missing an enquiry.",
    typical: ["Business website", "AI receptionist", "Local lead generation"],
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: "How does the process work?",
    answer:
      "It starts with a free consultation about your business and where enquiries get stuck. We then send a written proposal with scope, investment and milestones. Once approved, we design, build, launch and hand over — and on retainers we keep optimising monthly.",
  },
  {
    question: "How long does a website take?",
    answer:
      "It depends on the number of pages, features and how quickly content is ready. You get a dated timeline in the proposal before paying anything, and payments are tied to milestones — design approval and launch — so progress is always visible.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes. Every website includes 30 days of post-launch support for bugs, technical issues and minor corrections. Marketing retainers include ongoing communication and campaign support. If you need help beyond that, we’ll scope it with you.",
  },
  {
    question: "Can you automate our existing workflow?",
    answer:
      "Usually, yes. We map how the work happens today — who receives the enquiry, where it is recorded, what follow-up happens — and automate the repetitive steps with tools like n8n, WhatsApp and your CRM, keeping a person in the loop where judgement is needed.",
  },
  {
    question: "Do you manage advertising?",
    answer:
      "Yes. Our growth retainers cover Meta Ads or Google Ads setup, audience research, creative and copy support, optimisation and monthly reporting, focused on enquiries and sales rather than clicks.",
  },
  {
    question: "Is advertising spend included?",
    answer:
      "No. Our management fee covers our work. Your advertising budget is paid directly to Meta or Google from an ad account you own and control.",
  },
  {
    question: "Can you work with our existing CRM?",
    answer:
      "In most cases. If your CRM or tool has an API, webhook or native integration, we can connect enquiries, conversations and bookings to it. We confirm compatibility during scoping, before you commit.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send a short enquiry, book a free consultation, or message us on WhatsApp. Tell us what you want to build, automate or grow — we’ll come back with questions or a time to talk.",
  },
];

export const finalCtaContent = {
  eyebrow: "Start a conversation",
  title: "Tell us where your business is stuck.",
  accent: "We’ll show you where to start.",
  body: "A free, no-obligation consultation. You leave with a clear view of the problem and a practical next step — whether or not you work with us.",
};
