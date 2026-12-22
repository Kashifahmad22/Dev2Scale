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
  eyebrow: "For D2C brands and growing SMEs",
  /** Three display lines; the middle one is outlined over the glass mark. */
  headline: ["Websites, AI", "& ad systems", "built to scale."],
  intro:
    "Good businesses lose customers in the gaps. We build your website or online store, WhatsApp and AI automation, and performance ads to work as one system.",
  secondaryCta: { label: "See how it works", href: "#system" },
};

/** The three pillars in one plain line each (hero strip). */
export const heroPillars: { id: PillarId; label: string; line: string; href: string }[] = [
  { id: "build", label: "Build", line: "Websites & eCommerce", href: "/services/websites" },
  { id: "automate", label: "Automate", line: "AI & WhatsApp", href: "/services/automation" },
  { id: "grow", label: "Grow", line: "Meta & Google Ads", href: "/services/performance-marketing" },
];

export interface HomeGap {
  title: string;
  /** What replaces it once the system is in place. */
  after: string;
  pillar: PillarId;
  /** Short label in the enquiry form's gap picker. */
  short: string;
}

/** Six places customers slip away and what changes, in the order a customer meets them. */
export const homeGaps: HomeGap[] = [
  { title: "Ads you can’t measure", after: "Every campaign tied to enquiries", pillar: "grow", short: "Hard-to-track ads" },
  { title: "An outdated website", after: "A mobile-first site built to convert", pillar: "build", short: "Outdated site" },
  { title: "Missed calls and slow replies", after: "Instant WhatsApp and call replies", pillar: "automate", short: "Missed calls" },
  { title: "Manual spreadsheet copying", after: "Leads logged automatically", pillar: "automate", short: "Manual work" },
  { title: "Tools that don’t talk", after: "Website, WhatsApp and CRM in sync", pillar: "automate", short: "Disconnected tools" },
  { title: "Leads dropped after one reply", after: "Follow-ups that run on time", pillar: "automate", short: "Weak follow-up" },
];

/** Homepage system diagram. */
export const systemFlow = {
  inputs: ["Meta & Google Ads", "Website & Store", "WhatsApp & Calls", "Spreadsheets & Inbox"],
  outputs: ["Instant Replies", "Qualified Leads", "Booked Calls & Orders", "Clear Tracking"],
};

/** What we build, one card per service page. */
export const capabilities = [
  { title: "Websites", body: "Fast, clear and easy to enquire from.", href: "/services/websites" },
  { title: "Online stores", body: "Built to sell, simple to run.", href: "/services/ecommerce" },
  { title: "Automation", body: "Follow-ups and records that run themselves.", href: "/services/automation" },
  { title: "AI receptionists", body: "Calls and chats answered after hours.", href: "/services/ai-systems" },
  { title: "Performance ads", body: "Spend you can trace to enquiries.", href: "/services/performance-marketing" },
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

/** Homepage closing CTA. */
export const homeCta = {
  title: "Tell us where you’re losing customers.",
  accent: "We’ll map the fix.",
  body: "A free, no-obligation chat. You leave with a practical next step, whether or not you work with us.",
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
