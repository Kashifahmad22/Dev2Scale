/**
 * System diagrams for <SystemDiagramSlot />: Trigger → Logic / queue →
 * Data / CRM → Fallback / human. Typed data only; the component draws them.
 *
 * Rules (CLAUDE.md, case-study-integrity):
 * - `basis` is always shown. "typical" is how we would build it; "as-built"
 *   may only describe facts recorded in data/work.ts.
 * - No client statistics, uptime figures or failure rates.
 */
import type { DemoId } from "@/data/demos";
import type { StageId } from "@/data/stations";

export type LaneId = "trigger" | "logic" | "data" | "fallback";

export interface SystemNode {
  id: string;
  lane: LaneId;
  title: string;
  detail: string;
}

export interface SystemEdge {
  from: string;
  to: string;
  label: string;
  /** Drawn dashed: the path taken when something goes wrong or needs a person. */
  exception?: boolean;
}

export type SystemBasis = "typical" | "as-built" | "prototype";

export const basisLabels: Record<SystemBasis, string> = {
  typical: "Typical architecture · adapted to your tools",
  "as-built": "As built for this project",
  prototype: "Prototype architecture · demonstration",
};

export interface SystemDiagram {
  title: string;
  basis: SystemBasis;
  nodes: SystemNode[];
  edges: SystemEdge[];
  /** Who owns the accounts, keys and code. */
  ownershipBadge: string;
  /** One engineering decision and its reason. */
  tradeOffNote: string;
  /** Lane names, when the default four don't fit the system. */
  lanes?: Partial<Record<LaneId, string>>;
}

const OWNED = "Client-owned API keys · Exportable workflow JSON";

/** Four nodes in a row with labelled edges: the shape nearly every flow shares. */
function flow(
  meta: Omit<SystemDiagram, "nodes" | "edges">,
  [trigger, logic, data, fallback]: [title: string, detail: string][],
  [toLogic, toData, toFallback]: [string, string, string],
): SystemDiagram {
  const node = (lane: LaneId, [title, detail]: [string, string]): SystemNode => ({ id: lane, lane, title, detail });
  return {
    ...meta,
    nodes: [node("trigger", trigger), node("logic", logic), node("data", data), node("fallback", fallback)],
    edges: [
      { from: "trigger", to: "logic", label: toLogic },
      { from: "logic", to: "data", label: toData },
      { from: "logic", to: "fallback", label: toFallback, exception: true },
    ],
  };
}

/** The system behind each station of the connected journey (homepage). */
export const stationSystems: Record<StageId, SystemDiagram> = {
  attract: flow(
    {
      title: "Campaign tracking",
      basis: "typical",
      ownershipBadge: "Client-owned ad account and pixel",
      tradeOffNote: "Why the campaign ID travels with the lead: a click count can’t tell you which ad brought a customer.",
      lanes: { fallback: "Fallback / human" },
    },
    [
      ["Ad click", "Meta or Google, tagged with campaign and creative"],
      ["Landing match", "Each ad opens the page that repeats its offer"],
      ["Source record", "Campaign ID saved with the visit and the enquiry"],
      ["Spend review", "A person approves budget changes, not a script"],
    ],
    ["UTM + click ID", "store source", "outside agreed cost"],
  ),
  convert: flow(
    {
      title: "Enquiry capture",
      basis: "typical",
      ownershipBadge: "Client-owned domain, hosting and repository",
      tradeOffNote: "Why we validate on the server as well as the page: a form that only checks in the browser accepts anything a bot sends.",
    },
    [
      ["Form, call or WhatsApp", "One clear action per page"],
      ["Validate and de-duplicate", "Server checks, rate limit, spam trap"],
      ["Lead record", "Name, need and source in one row"],
      ["Direct channel", "If a send fails, the visitor gets WhatsApp with the message ready"],
    ],
    ["POST", "create lead", "delivery fails"],
  ),
  respond: flow(
    {
      title: "Instant reply",
      basis: "typical",
      ownershipBadge: OWNED,
      tradeOffNote: "Why low-confidence answers go to a person: a wrong answer costs more than a slightly slower one.",
    },
    [
      ["Message or call", "WhatsApp, web chat or phone"],
      ["Queue + AI reply", "Answers from approved business information only"],
      ["Slot and transcript", "Calendar hold, conversation saved"],
      ["Staff hand-over", "Unsure or urgent: a person is alerted with the context"],
    ],
    ["webhook", "book + log", "low confidence"],
  ),
  qualify: flow(
    {
      title: "Qualification and CRM",
      basis: "typical",
      ownershipBadge: OWNED,
      tradeOffNote: "Why every step is safe to run twice: messaging platforms can deliver the same event more than once.",
    },
    [
      ["New lead event", "From the form, chat or call"],
      ["Rules + scoring", "Idempotency check, then need, budget and timing"],
      ["CRM upsert", "One contact per customer, with an owner"],
      ["Retry, then alert", "Failed runs retry, then a person is told"],
    ],
    ["event", "update contact", "CRM unavailable"],
  ),
  close: flow(
    {
      title: "Follow-up and attribution",
      basis: "typical",
      ownershipBadge: "Client-owned CRM and reporting",
      tradeOffNote: "Why a sale is confirmed by a person: only the business knows whether money changed hands.",
    },
    [
      ["Deal stage changes", "Won, lost or gone quiet"],
      ["Follow-up sequence", "Stops the moment the customer replies"],
      ["Sale matched to source", "Campaign ID joined to the CRM record"],
      ["Monthly review", "People decide what to scale and what to stop"],
    ],
    ["stage event", "write outcome", "unmatched sale"],
  ),
};

/** The system behind each interactive demo (/solutions lab). */
export const demoSystems: Record<DemoId, SystemDiagram> = {
  receptionist: {
    title: "AI receptionist",
    basis: "typical",
    ownershipBadge: OWNED,
    tradeOffNote: "Why the calendar is checked during the call: offering a slot that has gone is worse than offering none.",
    nodes: [
      { id: "call", lane: "trigger", title: "Inbound call", detail: "Telephony number, forwarded after hours or when busy" },
      { id: "stt", lane: "logic", title: "Speech to text", detail: "Streaming transcript of the caller" },
      { id: "router", lane: "logic", title: "LLM router", detail: "Understands intent, asks for what’s missing" },
      { id: "calendar", lane: "data", title: "Calendar check", detail: "Live slots, held while the caller decides" },
      { id: "summary", lane: "data", title: "Summary webhook", detail: "Reason, name, slot and transcript to your team" },
      { id: "human", lane: "fallback", title: "Human escalation", detail: "Emergency, complaint or unsure: transfer or call back" },
    ],
    edges: [
      { from: "call", to: "stt", label: "audio" },
      { from: "stt", to: "router", label: "text" },
      { from: "router", to: "calendar", label: "find a slot" },
      { from: "router", to: "summary", label: "call ends" },
      { from: "router", to: "human", label: "out of scope", exception: true },
    ],
  },
  whatsapp: flow(
    {
      title: "WhatsApp qualification",
      basis: "typical",
      ownershipBadge: "Client-owned WhatsApp Business account · Exportable workflow JSON",
      tradeOffNote: "Why three questions, not ten: each extra question is another place for a customer to leave.",
    },
    [
      ["WhatsApp message", "Inbound webhook from the Business API"],
      ["Question flow + score", "Need, budget and timing against your rules"],
      ["CRM contact", "Answers saved as fields, not a screenshot"],
      ["Owner alert", "Hot lead or a request for a person: straight to your team"],
    ],
    ["webhook", "save answers", "hot, or asks for a person"],
  ),
  "follow-up": flow(
    {
      title: "Automated follow-up",
      basis: "typical",
      ownershipBadge: OWNED,
      tradeOffNote: "Why we check for a reply just before every send: a reminder after the customer has answered looks careless.",
    },
    [
      ["No reply yet", "Timer starts when the quote or answer goes out"],
      ["Scheduled steps", "Check for a reply, then send or stop"],
      ["CRM timeline", "Every message and reply on one record"],
      ["Person takes over", "A reply pauses the sequence and assigns an owner"],
    ],
    ["wait", "log step", "customer replies"],
  ),
  crm: flow(
    {
      title: "Enquiry to CRM",
      basis: "typical",
      ownershipBadge: OWNED,
      tradeOffNote: "Why the enquiry is stored before anything is sent: if a message fails, the lead is still there.",
    },
    [
      ["Website form", "Signed POST from your site"],
      ["Validate + queue", "Check fields, drop duplicates, then process"],
      ["CRM upsert", "Contact, source and owner"],
      ["Retry + team alert", "Failed steps retry, then a person is told"],
    ],
    ["POST", "create or update", "a step fails"],
  ),
};

/** /services/automation: a lead workflow with its failure paths visible. */
export const automationSystem: SystemDiagram = {
  title: "A lead workflow, with its failure paths",
  basis: "typical",
  ownershipBadge: "Client-owned API keys · Runs in your n8n · Exportable workflow JSON",
  tradeOffNote: "Why we retry before alerting anyone: most failures are a brief outage, and your team shouldn’t be woken for those.",
  nodes: [
    { id: "sources", lane: "trigger", title: "Form, WhatsApp, Meta lead", detail: "Webhooks verified by signature" },
    { id: "check", lane: "logic", title: "Idempotency check", detail: "The same event never creates two leads" },
    { id: "queue", lane: "logic", title: "n8n queue", detail: "Qualify, route and schedule follow-ups" },
    { id: "crm", lane: "data", title: "CRM upsert", detail: "One contact, one owner, full history" },
    { id: "log", lane: "data", title: "Run log", detail: "What happened, when and why" },
    { id: "retry", lane: "fallback", title: "Retry, then escalate", detail: "Spaced retries, then a WhatsApp or email alert to a named person" },
  ],
  edges: [
    { from: "sources", to: "check", label: "webhook" },
    { from: "check", to: "queue", label: "new event" },
    { from: "queue", to: "crm", label: "update" },
    { from: "queue", to: "log", label: "record run" },
    { from: "queue", to: "retry", label: "step fails", exception: true },
  ],
};

/** /services/performance-marketing: Ad → page → conversation → CRM → sale. */
export const attributionSystem: SystemDiagram = {
  title: "From ad to verified sale",
  basis: "typical",
  ownershipBadge: "Client-owned ad account, pixel and CRM",
  tradeOffNote: "Why the last step is a person: platforms count clicks and calls, but only the business can confirm a sale.",
  lanes: { trigger: "Ad", logic: "Landing & enquiry", data: "CRM", fallback: "Verified by you" },
  nodes: [
    { id: "ad", lane: "trigger", title: "Ad", detail: "Campaign, audience and creative tagged" },
    { id: "page", lane: "logic", title: "Landing page", detail: "Repeats the ad’s offer, one action" },
    { id: "talk", lane: "logic", title: "WhatsApp or call", detail: "Source carried into the conversation" },
    { id: "crm", lane: "data", title: "CRM record", detail: "Lead, source and stage in one place" },
    { id: "sale", lane: "fallback", title: "Verified sale", detail: "Your team marks it won, with its value" },
  ],
  edges: [
    { from: "ad", to: "page", label: "click + campaign ID" },
    { from: "page", to: "talk", label: "enquire" },
    { from: "talk", to: "crm", label: "log lead" },
    { from: "crm", to: "sale", label: "confirm outcome" },
    { from: "sale", to: "ad", label: "informs next budget" },
  ],
};

/** /work/ai-receptionist-prototype. Labelled a prototype wherever it renders. */
export const prototypeSystem: SystemDiagram = {
  ...demoSystems.receptionist,
  title: "How one call moves through the system",
  basis: "prototype",
  ownershipBadge: "Designed for client-owned telephony and API keys",
  tradeOffNote: "Why details are read back before moving on: names and numbers are easy to mishear on a call.",
};

/** /work/gharbeyond. Facts from `gharbeyond` in data/work.ts. */
export const gharBeyondSystem: SystemDiagram = flow(
  {
    title: "From browsing to a quotable enquiry",
    basis: "as-built",
    ownershipBadge: "Static site on Vercel · No framework, no build step",
    tradeOffNote: "Why WhatsApp instead of an inbox: it’s the channel the team already works in all day.",
    lanes: { logic: "Page logic", data: "Content data", fallback: "Human reply" },
  },
  [
    ["Destination or package page", "The visitor’s choice is carried forward"],
    ["Trip planner", "Nine fields become one structured message"],
    ["Two data files", "Destinations and packages, edited without a redesign"],
    ["Agency on WhatsApp", "The team replies with a plan, not a question"],
  ],
  ["pre-selects destination", "reads trips", "opens WhatsApp"],
);

/** /work/psh-sarees. Facts from `pshStore` in data/work.ts. */
export const pshSystem: SystemDiagram = {
  title: "From campaign to a packed order",
  basis: "as-built",
  ownershipBadge: "Run by the owner from the store admin",
  tradeOffNote: "Why payment exceptions get their own screen: an unclear payment needs a person to look at it.",
  lanes: { logic: "Storefront", data: "Orders & stock", fallback: "Needs attention" },
  nodes: [
    { id: "land", lane: "trigger", title: "Festive or price page", detail: "A landing page that matches the campaign" },
    { id: "cart", lane: "logic", title: "Product and bag", detail: "PIN-code check, shipping shown up front" },
    { id: "pay", lane: "logic", title: "Razorpay checkout", detail: "UPI, cards and netbanking" },
    { id: "admin", lane: "data", title: "Store admin", detail: "Orders, products and stock by variant" },
    { id: "review", lane: "fallback", title: "Owner review", detail: "Payments to review, returns and low stock" },
  ],
  edges: [
    { from: "land", to: "cart", label: "browse" },
    { from: "cart", to: "pay", label: "checkout" },
    { from: "pay", to: "admin", label: "order" },
    { from: "admin", to: "review", label: "exception", exception: true },
  ],
};

/** /work/patna-fashion: the general pattern for the gap after the ads. */
export const callsSystem: SystemDiagram = flow(
  {
    title: "What a call needs after the ad",
    basis: "typical",
    ownershipBadge: OWNED,
    tradeOffNote: "Why a call system still ends with a person: some questions can only be answered at the counter.",
  },
  [
    ["Customer taps Call", "Meta counts this as a call placed"],
    ["Answer or route", "Staff first; an assistant when the counter is busy"],
    ["Call record", "Who called, what they asked for"],
    ["Staff call back", "Missed or complex calls go to a named person"],
  ],
  ["rings", "log call", "missed or complex"],
);
