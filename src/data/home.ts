/**
 * Homepage copy and shared marketing content (problems, industries, FAQs).
 * Every statement here must satisfy the claims policy in
 * .claude/skills/dev2scale-brand/SKILL.md.
 */

import type { PillarId } from "@/data/agency";
import type { DemoId } from "@/data/demos";

export interface FaqItem {
  question: string;
  answer: string;
}

export const heroContent = {
  eyebrow: "For D2C brands and growing businesses",
  /** Point of view; the last line is the muted clause. */
  headline: ["Good businesses", "lose customers", "in the gaps."],
  intro:
    "We build websites, online stores, WhatsApp and AI automation, and Meta and Google Ads for D2C brands and growing SMEs. All built to work together, so fewer customers slip away.",
  secondaryCta: { label: "See our work", href: "#work" },
};

/** The three pillars in one plain line each (hero strip). */
export const heroPillars: { id: PillarId; label: string; line: string; href: string }[] = [
  { id: "build", label: "Build", line: "Websites, online stores and landing pages", href: "/services/websites" },
  { id: "automate", label: "Automate", line: "WhatsApp, AI receptionists and follow-ups", href: "/services/automation" },
  { id: "grow", label: "Grow", line: "Meta and Google Ads, with clear reports", href: "/services/performance-marketing" },
];

export interface HomeGap {
  title: string;
  problem: string;
  /** What we build to fix it. */
  fix: string;
  pillar: PillarId;
  /** Short label in the enquiry form's gap picker. */
  short: string;
}

/** Six places customers slip away, in the order a customer meets them. */
export const homeGaps: HomeGap[] = [
  {
    title: "Ads you can’t measure",
    problem: "You spend, but can’t see which ad sold.",
    fix: "Tracked landing pages, clear reports",
    pillar: "grow",
    short: "Hard-to-track ads",
  },
  {
    title: "An outdated website",
    problem: "Visitors judge you before they call.",
    fix: "A fast new website or online store",
    pillar: "build",
    short: "Outdated website",
  },
  {
    title: "Missed calls and messages",
    problem: "After hours, buyers try someone else.",
    fix: "AI receptionist and WhatsApp replies",
    pillar: "automate",
    short: "Missed enquiries",
  },
  {
    title: "Hours lost to copy-paste",
    problem: "Your team types leads into a sheet.",
    fix: "Every enquiry saved automatically",
    pillar: "automate",
    short: "Manual data entry",
  },
  {
    title: "Tools that don’t talk",
    problem: "Customer details sit in different places.",
    fix: "One connected list of customers",
    pillar: "automate",
    short: "Disconnected tools",
  },
  {
    title: "Leads that go quiet",
    problem: "You reply once, then never again.",
    fix: "Follow-ups that send themselves",
    pillar: "automate",
    short: "Weak follow-up",
  },
];

/** The homepage's one journey: what we build, in the order a sale happens. */
export const growthSteps: { title: string; body: string; service: string; href: string }[] = [
  {
    title: "Bring buyers in",
    body: "Ads aimed at people likely to buy.",
    service: "Ads",
    href: "/services/performance-marketing",
  },
  {
    title: "Turn visits into enquiries",
    body: "A fast site with one clear next step.",
    service: "Websites and stores",
    href: "/services/websites",
  },
  {
    title: "Reply in seconds",
    body: "WhatsApp and calls, day and night.",
    service: "AI receptionist",
    href: "/services/ai-systems",
  },
  {
    title: "Follow up automatically",
    body: "Reminders go out on their own.",
    service: "Automation",
    href: "/services/automation",
  },
  {
    title: "Track what actually sold",
    body: "See which ad led to each sale.",
    service: "Tracking",
    href: "/services/performance-marketing",
  },
];

/** Four things a visitor can check for themselves. */
export const credibilityPoints = [
  {
    title: "Written scope first",
    body: "Agreed in writing before anything starts.",
    href: "/process",
  },
  {
    title: "Results with their source",
    body: "Every number says where it came from.",
    href: "/work",
  },
  {
    title: "Working demos",
    body: "Try what we build before you call.",
    href: "/solutions",
  },
  {
    title: "Everything in your name",
    body: "Domains, ad accounts and code are yours.",
    href: "/process#ownership",
  },
];

/** Homepage founder snapshot and /about. */
export const aboutContent = {
  title: "Technical enough to build it.",
  accent: "Commercial enough to know why.",
  body: "Development, automation and marketing under one roof, so the people building your website also understand the ads pointing at it.",
};

/** Homepage closing CTA. */
export const homeCta = {
  title: "Every business leaks somewhere.",
  accent: "Let’s find yours.",
  body: "A free, no-obligation chat about where you lose customers and what to fix first.",
};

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

export interface Industry {
  name: string;
  need: string;
  typical: string[];
  /** The demo closest to this business (id in data/demos.ts). */
  demo: DemoId;
  service: { label: string; href: string };
}

export const industries: Industry[] = [
  {
    name: "D2C & eCommerce brands",
    need: "A store that converts, and campaigns measured on sales.",
    typical: ["Store build", "Abandoned-cart follow-up", "Performance campaigns"],
    demo: "follow-up",
    service: { label: "eCommerce stores", href: "/services/ecommerce" },
  },
  {
    name: "Growing SMEs",
    need: "Sales, operations and marketing that keep up as enquiries climb.",
    typical: ["CRM and workflow automation", "Conversion-focused website", "Lead generation"],
    demo: "crm",
    service: { label: "Automation", href: "/services/automation" },
  },
  {
    name: "Professional & service firms",
    need: "Credibility up front, qualified consultations booked, and follow-ups that don’t rely on memory.",
    typical: ["Authority website", "Lead qualification", "Booking and follow-up flows"],
    demo: "follow-up",
    service: { label: "Websites", href: "/services/websites" },
  },
  {
    name: "Retail & wholesale",
    need: "Footfall, repeat buyers and bulk enquiries handled quickly.",
    typical: ["Catalogue website", "WhatsApp enquiry flows", "Local Meta campaigns"],
    demo: "whatsapp",
    service: { label: "Performance marketing", href: "/services/performance-marketing" },
  },
  {
    name: "Startups",
    need: "Launch fast, learn what converts, automate before hiring.",
    typical: ["Landing pages", "Web app MVPs", "n8n operations"],
    demo: "crm",
    service: { label: "Websites", href: "/services/websites" },
  },
  {
    name: "Local showrooms & clinics",
    need: "Found on Google, easy to call, never missing an enquiry.",
    typical: ["Business website", "AI receptionist", "Local lead generation"],
    demo: "receptionist",
    service: { label: "AI systems", href: "/services/ai-systems" },
  },
];

/** General questions, split by where they come up. Service-specific ones live in data/services.ts. */
export const processFaqs: FaqItem[] = [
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
];

export const contactFaqs: FaqItem[] = [
  {
    question: "How do we get started?",
    answer:
      "Send a short enquiry, book a free consultation, or message us on WhatsApp. Tell us what you want to build, automate or grow — we’ll come back with questions or a time to talk.",
  },
  {
    question: "Can you automate our existing workflow?",
    answer:
      "Usually, yes. We map how the work happens today — who receives the enquiry, where it is recorded, what follow-up happens — and automate the repetitive steps with tools like n8n, WhatsApp and your CRM, keeping a person in the loop where judgement is needed.",
  },
  {
    question: "Is advertising spend included?",
    answer:
      "No. Our management fee covers our work. Your advertising budget is paid directly to Meta or Google from an ad account you own and control.",
  },
];

export const finalCtaContent = {
  eyebrow: "Start a conversation",
  title: "Tell us where your business is stuck.",
  accent: "We’ll show you where to start.",
  body: "A free, no-obligation consultation. You leave with a clear view of the problem and a practical next step — whether or not you work with us.",
};
