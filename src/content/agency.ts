/**
 * Dev2Scale commercial model: pillars, packages, pricing terms, work and
 * process. Prices are the business's stated prices — do not edit, round or
 * extend them without the owner's approval (see CLAUDE.md).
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
/* Packages & pricing                                                          */
/* -------------------------------------------------------------------------- */

export type PriceType = "one-time" | "monthly" | "custom";

export interface Package {
  id: string;
  pillar: Extract<PillarId, "build" | "grow">;
  name: string;
  price: string;
  priceType: PriceType;
  billing: string;
  badge?: string;
  audience: string[];
  outcome: string;
  summary: string;
  includes: string[];
  cta: string;
  notes?: string[];
}

export const websitePackages: Package[] = [
  {
    id: "digital-presence",
    pillar: "build",
    name: "Digital Presence",
    price: "₹15,000–₹20,000",
    priceType: "one-time",
    billing: "One-time website project",
    audience: ["Local businesses", "Startups", "Consultants", "Service businesses"],
    outcome: "Credibility, professional presence, and customer accessibility.",
    summary:
      "A clear, polished online presence for businesses ready to look established and easy to contact.",
    includes: [
      "2–3 page website",
      "Premium responsive design",
      "WhatsApp and click-to-call",
      "Contact form and Google Maps",
      "Social links, deployment, and domain-connection support",
      "SSL, basic speed optimisation, and SEO structure",
      "30 days post-launch support",
    ],
    cta: "Build my website",
  },
  {
    id: "business-growth",
    pillar: "build",
    name: "Business Growth",
    price: "₹20,000–₹30,000",
    priceType: "one-time",
    billing: "One-time website project",
    badge: "Recommended",
    audience: [
      "Growing businesses",
      "Established local businesses",
      "Brands",
      "Lead-generating businesses",
    ],
    outcome: "A professional website that works as a digital salesperson.",
    summary:
      "A conversion-focused website for businesses investing in stronger sales journeys and lead capture.",
    includes: [
      "4–6 page website and premium UI/UX",
      "Conversion-focused structure and multiple enquiry points",
      "WhatsApp, click-to-call, and contact capture",
      "Analytics, Meta Pixel, and lead-conversion tracking",
      "Testimonials, FAQ, and conversion CTAs",
      "30 days post-launch support",
    ],
    cta: "Let’s build for growth",
  },
  {
    id: "ecommerce-growth",
    pillar: "build",
    name: "Ecommerce Growth",
    price: "₹40,000–₹50,000",
    priceType: "one-time",
    billing: "One-time eCommerce project",
    badge: "eCommerce",
    audience: ["D2C brands", "Fashion and jewellery brands", "Lifestyle brands", "Product businesses"],
    outcome: "A store designed to generate online sales.",
    summary: "A full eCommerce foundation for product businesses selling directly online.",
    includes: [
      "Store, product, collection, cart, and checkout architecture",
      "Payment, shipping, order, customer, and inventory setup",
      "Discounts, WhatsApp/social integrations, analytics, and conversion tracking",
      "Up to 25 product uploads and admin training",
      "30 days premium post-launch support",
    ],
    cta: "Build my store",
    notes: ["Platform capabilities and paid subscriptions are confirmed in the project scope."],
  },
];

export const performancePackages: Package[] = [
  {
    id: "performance-launch",
    pillar: "grow",
    name: "Performance Launch",
    price: "₹12,000–₹15,000",
    priceType: "monthly",
    billing: "Per month · management fee",
    audience: [
      "Businesses new to advertising",
      "Local businesses",
      "Service businesses",
      "Lead-generation campaigns",
    ],
    outcome: "Launch, generate data, and identify what works.",
    summary:
      "A focused start for businesses ready to test paid acquisition with a clear operating rhythm.",
    includes: [
      "Business, customer, and competitor understanding",
      "Meta Ads or Google Ads campaign setup",
      "Audience research and budget allocation",
      "Ad-copy support, monitoring, and optimisation",
      "Basic conversion and lead tracking",
      "Monthly reporting",
    ],
    cta: "Start advertising",
    notes: ["Advertising spend is separate from the Dev2Scale management fee."],
  },
  {
    id: "performance-growth",
    pillar: "grow",
    name: "Performance Growth",
    price: "₹18,000–₹25,000",
    priceType: "monthly",
    billing: "Per month · management fee",
    badge: "Recommended",
    audience: [
      "Active lead generators",
      "Brands wanting consistent growth",
      "Businesses ready to test and optimise",
    ],
    outcome: "Build a repeatable customer-acquisition system.",
    summary: "A full-funnel engagement that improves acquisition performance over time.",
    includes: [
      "Everything in Performance Launch",
      "TOFU, MOFU, BOFU, and retargeting strategy",
      "Audience, creative, copy, offer, and objective testing",
      "Landing-page performance analysis",
      "Regular analysis and monthly growth recommendations",
    ],
    cta: "Scale my acquisition",
    notes: ["Advertising spend is separate from the Dev2Scale management fee."],
  },
  {
    id: "ecommerce-scale",
    pillar: "grow",
    name: "Ecommerce Scale",
    price: "₹25,000–₹30,000",
    priceType: "monthly",
    billing: "Per month · management fee",
    audience: ["eCommerce and D2C brands", "Fashion brands", "Brands actively investing in advertising"],
    outcome: "Find winning campaigns and scale them efficiently.",
    summary:
      "A performance programme built for product-led acquisition, conversion, and remarketing.",
    includes: [
      "Everything in Performance Growth",
      "Product, audience, creative, offer, and landing-page testing",
      "Discovery-to-retargeting campaign strategy",
      "Add-to-cart and checkout analysis",
      "CPA, ROAS, AOV, conversion, and retention monitoring",
    ],
    cta: "Scale my store",
    notes: ["Advertising spend is separate from the Dev2Scale management fee."],
  },
];

export const customAutomationOffer = {
  name: "Automation & AI systems",
  price: "Custom scope",
  billing: "Quoted per project after a scoping call",
  description:
    "AI receptionists, WhatsApp automation, lead qualification, follow-ups, booking and CRM workflows are priced on the workflow, the tools involved and the volume — not from a menu.",
  systems: [
    "AI voice receptionist",
    "WhatsApp lead qualification",
    "Automated follow-ups",
    "Booking and CRM automation",
    "n8n business workflows",
    "Custom AI agents & integrations",
  ],
  howWeQuote: [
    "A free scoping call to map the current process",
    "A written proposal with the workflow, tools and a fixed project fee",
    "Any third-party running costs (AI, messaging, telephony) listed separately and billed to your accounts",
  ],
  cta: "Scope my automation",
};

/** How the four fee types differ — used on pricing surfaces. */
export const feeTypes = [
  {
    id: "one-time",
    label: "One-time project fee",
    applies: "Websites & eCommerce",
    body: "A fixed project price agreed before work starts, paid in three milestones.",
  },
  {
    id: "monthly",
    label: "Monthly management fee",
    applies: "Performance marketing",
    body: "Dev2Scale's fee for planning, running and optimising campaigns. Paid monthly in advance.",
  },
  {
    id: "ad-spend",
    label: "Advertising spend",
    applies: "Paid to Meta / Google",
    body: "Your media budget. Never included in our fee — it is paid from your own ad account, which you control.",
  },
  {
    id: "custom",
    label: "Custom project quote",
    applies: "Automation & AI systems",
    body: "Scoped per workflow after a call. Third-party running costs are listed separately.",
  },
] as const;

export const paymentTerms = {
  website: [
    "50% advance before work begins",
    "30% after primary design approval",
    "20% before final launch",
  ],
  performance: "Monthly retainer paid in advance.",
  advertising: "Advertising spend is separate from Dev2Scale’s management fee.",
  support: {
    website:
      "30 days post-launch support for bug fixes, technical issues, minor corrections, and deployment-related support.",
    performance: "Ongoing communication, campaign updates, and technical campaign support.",
  },
  exclusions: [
    "Domain purchase and hosting",
    "Shopify subscriptions, premium themes, plugins, or apps",
    "Payment-gateway and shipping-partner charges",
    "Advertising spend",
    "Professional photography or video production",
    "Additional product uploads",
    "Unlimited revisions",
    "Major features added after approval",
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
    // Full case study and evidence: src/content/work.ts → /work/patna-fashion.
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
  summary: string;
  detail: string;
  youGet: string;
}

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    summary: "Understand the business before recommending anything.",
    detail:
      "A free consultation about your customers, how enquiries arrive today, where they get stuck, and what you want to change.",
    youGet: "A clear read of the problem and whether we are the right fit",
  },
  {
    index: "02",
    title: "Strategize",
    summary: "Decide what to build, automate or run — and in what order.",
    detail:
      "We map the customer journey and the tools involved, then write a proposal with scope, deliverables, price and milestones.",
    youGet: "A written proposal with a fixed scope and price",
  },
  {
    index: "03",
    title: "Build",
    summary: "Design and develop in reviewable stages.",
    detail:
      "Design first, then development. You review and approve at each milestone, and the payment schedule follows those approvals.",
    youGet: "Design approval before development starts",
  },
  {
    index: "04",
    title: "Launch",
    summary: "Go live with tracking and a hand-over.",
    detail:
      "We deploy, connect domains, analytics and integrations, test enquiry routes end-to-end, and walk your team through what was built.",
    youGet: "A working system, admin access, and a walkthrough",
  },
  {
    index: "05",
    title: "Optimize",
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

export const budgetOptions = [
  "Under ₹20,000",
  "₹20,000 – ₹50,000",
  "₹50,000 – ₹2,00,000",
  "Above ₹2,00,000",
  "Not sure yet",
] as const;
