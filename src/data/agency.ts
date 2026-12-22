/**
 * Dev2Scale commercial model: pillars, engagement models, work and process.
 * Service prices are not published anywhere on the site; scope and investment
 * are agreed in a written proposal (see CLAUDE.md).
 */

export type PillarId = "build" | "automate" | "grow";

export interface Pillar {
  id: PillarId;
  index: string;
  label: string;
  verb: string;
  title: string;
  summary: string;
  value: string;
  capabilities: string[];
  outcomes: string[];
  services: { label: string; href: string }[];
}

export const pillars: Pillar[] = [
  {
    id: "build",
    index: "01",
    label: "Build",
    verb: "Build better",
    title: "Digital experiences that earn trust and capture demand.",
    summary:
      "Business websites, landing pages, eCommerce stores and custom web apps — designed around what your customer needs to see before they enquire or buy.",
    value:
      "Your website becomes the place where interest turns into an enquiry, a call or an order — not just a brochure.",
    capabilities: [
      "Business websites",
      "Landing pages",
      "eCommerce stores",
      "Custom web applications",
      "Website redesigns",
      "Conversion-focused UX",
    ],
    outcomes: [
      "Looks established on every device",
      "Clear routes to call, WhatsApp or enquire",
      "Tracking in place from day one",
    ],
    services: [
      { label: "Websites", href: "/services/websites" },
      { label: "eCommerce", href: "/services/ecommerce" },
    ],
  },
  {
    id: "automate",
    index: "02",
    label: "Automate",
    verb: "Automate smarter",
    title: "Operations that answer, record and follow up on their own.",
    summary:
      "AI receptionists, WhatsApp automation, lead qualification, follow-ups, booking and CRM workflows — connected to the tools you already use.",
    value:
      "Every enquiry gets a timely reply and lands in one place, and your team stops copying details between apps.",
    capabilities: [
      "AI receptionists & voice agents",
      "WhatsApp automation",
      "Lead capture & qualification",
      "Automated follow-ups",
      "CRM integrations & booking",
      "n8n workflow automation",
    ],
    outcomes: [
      "No enquiry left sitting in an inbox",
      "Less repetitive admin",
      "A record of every lead and conversation",
    ],
    services: [
      { label: "Automation", href: "/services/automation" },
      { label: "AI Systems", href: "/services/ai-systems" },
    ],
  },
  {
    id: "grow",
    index: "03",
    label: "Grow",
    verb: "Grow faster",
    title: "Marketing measured in enquiries and sales, not clicks.",
    summary:
      "Meta Ads, lead generation, campaign strategy, conversion optimisation and marketing automation — tied to what happens after the click.",
    value:
      "Your ad budget is judged on the customers it brings in, with a clear view of what to scale and what to stop.",
    capabilities: [
      "Performance marketing",
      "Meta Ads",
      "Lead generation",
      "Conversion optimisation",
      "Marketing automation",
      "Campaign strategy",
    ],
    outcomes: [
      "Campaigns linked to real enquiries",
      "Monthly read-out of what worked",
      "Landing pages that match the ad",
    ],
    services: [{ label: "Performance Marketing", href: "/services/performance-marketing" }],
  },
];

/* -------------------------------------------------------------------------- */
/* Engagement models (unpriced)                                                */
/* -------------------------------------------------------------------------- */

/**
 * How we work with clients. Deliberately unpriced: scope and investment are
 * agreed in a written proposal. Do not add prices or bands here (CLAUDE.md).
 */
export interface EngagementModel {
  id: "build" | "automation" | "retainer";
  pillar: PillarId;
  name: string;
  suits: string;
  summary: string;
  points: string[];
  cta: { label: string; href: string };
}

export const engagementModels: EngagementModel[] = [
  {
    id: "build",
    pillar: "build",
    name: "Fixed-Scope Builds",
    suits: "Websites, stores, landing pages and web apps",
    summary: "A defined project with one agreed scope, one agreed investment and a launch date.",
    points: ["Milestones tied to your approvals", "Hand-over, training and 30 days of support"],
    cta: { label: "Discuss scope", href: "/contact?need=websites" },
  },
  {
    id: "automation",
    pillar: "automate",
    name: "Custom Automation & AI Systems",
    suits: "AI receptionists, WhatsApp replies and connected tools",
    summary: "Scoped per workflow after we map how the work happens today.",
    points: ["Built in tools and accounts you own", "Running costs listed separately, up front"],
    cta: { label: "Discuss scope", href: "/contact?need=automation" },
  },
  {
    id: "retainer",
    pillar: "grow",
    name: "Growth Retainers",
    suits: "Meta and Google Ads, testing and reporting",
    summary: "Ongoing campaign work with a monthly read-out of what to scale and what to stop.",
    points: ["Ad spend paid from your own ad account", "Plain-language monthly reporting"],
    cta: { label: "Discuss scope", href: "/contact?need=performance-marketing" },
  },
];

/** The commercial promises that replace a price list. */
export const engagementTerms = {
  headline: "Scope & investment agreed in writing before anything starts",
  promises: [
    "A written proposal with scope, deliverables, timeline and investment",
    "Fixed milestones: you approve each stage before the next begins",
    "Zero hidden fees: anything extra is quoted before work starts",
    "Third-party accounts are held in your name and billed to you directly",
  ],
  advertising: "Advertising spend is separate from Dev2Scale’s management fee.",
  support: {
    website:
      "30 days post-launch support for bug fixes, technical issues, minor corrections, and deployment-related support.",
    performance: "Ongoing communication, campaign updates, and technical campaign support.",
  },
  /** Costs outside our fee, always listed in the proposal. */
  thirdParty: [
    "Domain purchase and hosting",
    "Shopify subscriptions, premium themes, plugins, or apps",
    "Payment-gateway and shipping-partner charges",
    "Advertising spend",
    "AI, messaging and telephony usage",
    "Professional photography or video production",
  ],
};

/* -------------------------------------------------------------------------- */
/* Work                                                                       */
/* -------------------------------------------------------------------------- */

/**
 * verified        — Dev2Scale holds platform data / documents.
 * client-reported — the client told us; not independently audited.
 * estimate        — a projection; never shown as a result.
 */
export type Evidence = "verified" | "client-reported" | "estimate";

export interface CaseStudyMetric {
  value: string;
  label: string;
  evidence: Evidence;
  note: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  pillar: PillarId;
  service: string;
  serviceHref: string;
  title: string;
  summary: string;
  whatWeDid: string[];
  metrics: CaseStudyMetric[];
  /** Plain-language caveats shown with the result. */
  caveats: string[];
}

/**
 * Only real, permissioned work belongs here. Patna Fashion is the one result on
 * record: the headline figure was reported by the business; platform, spend and
 * creative details have not been supplied, so they are not shown.
 */
export const workItems: CaseStudy[] = [
  {
    id: "patna-fashion",
    client: "Patna Fashion",
    pillar: "grow",
    service: "Performance Marketing",
    serviceHref: "/services/performance-marketing",
    title: "A festive-season Meta campaign for a menswear showroom.",
    summary:
      "We ran Meta “Call now” ads for Patna Fashion, a men’s fashion showroom in Begusarai, during the Durga Puja season: ₹2 lakh+ in business-reported sales during the campaign period, alongside approximately ₹2,000 in Meta advertising spend.",
    // Full case study and evidence: src/data/work.ts → /work/patna-fashion.
    whatWeDid: [
      "Planned a local, call-focused Meta campaign for the festive season",
      "Directed in-store creatives around one offer: Buy 2 Get 1 Free",
      "Optimised for calls placed — customers ringing the shop",
    ],
    metrics: [
      {
        value: "₹2L+",
        label: "Sales during the campaign period",
        evidence: "client-reported",
        note: "Reported by the business, alongside approximately ₹2,000 in Meta ad spend.",
      },
    ],
    caveats: [
      "Sales were reported by the business during the campaign period. The full amount has not been independently attributed to advertising.",
    ],
  },
];

export const evidenceLabels: Record<Evidence, string> = {
  verified: "Verified",
  "client-reported": "Client-reported",
  estimate: "Estimate",
};

/* -------------------------------------------------------------------------- */
/* Process                                                                    */
/* -------------------------------------------------------------------------- */

export interface ProcessStep {
  index: string;
  title: string;
  /** A few words, for the homepage ribbon. */
  short: string;
  summary: string;
  detail: string;
  youGet: string;
}

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    short: "A free call about your business",
    summary: "Understand the business before recommending anything.",
    detail:
      "A free consultation about your customers, how enquiries arrive today, where they get stuck, and what you want to change.",
    youGet: "A clear read of the problem and whether we are the right fit",
  },
  {
    index: "02",
    title: "Strategize",
    short: "A written plan and scope",
    summary: "Decide what to build, automate or run — and in what order.",
    detail:
      "We map the customer journey and the tools involved, then write a proposal with scope, deliverables, investment and milestones.",
    youGet: "A written proposal with a fixed scope and investment",
  },
  {
    index: "03",
    title: "Build",
    short: "You approve each stage",
    summary: "Design and develop in reviewable stages.",
    detail:
      "Design first, then development. You review and approve at each milestone, and payments follow those approvals.",
    youGet: "Design approval before development starts",
  },
  {
    index: "04",
    title: "Launch",
    short: "Go live, with a hand-over",
    summary: "Go live with tracking and a hand-over.",
    detail:
      "We deploy, connect domains, analytics and integrations, test enquiry routes end-to-end, and walk your team through what was built.",
    youGet: "A working system, admin access, and a walkthrough",
  },
  {
    index: "05",
    title: "Optimize",
    short: "Improve from real results",
    summary: "Improve from what the data shows.",
    detail:
      "Websites include 30 days of post-launch support. Marketing and automation engagements continue with monthly reviews of what is working.",
    youGet: "Support after launch and a monthly read-out on retainers",
  },
];

export const consultationOptions = [
  "Website",
  "eCommerce store",
  "Automation / AI system",
  "Performance marketing",
  "Not sure yet",
] as const;

/** When the visitor wants to start — a qualification signal, not a commitment. */
export const timelineOptions = [
  "As soon as possible",
  "Within a month",
  "In 1–3 months",
  "Just exploring",
] as const;

/** Scope readiness, not price bands: we don't publish or ask for rupee ranges. */
export const budgetOptions = [
  "Budget already approved",
  "Budget in mind, scope still open",
  "Need help scoping first",
  "Prefer to discuss on a call",
] as const;
