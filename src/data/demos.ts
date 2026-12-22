/**
 * Interactive demonstration scripts. All businesses, people and numbers here
 * are fictional and the demos run entirely in the browser — nothing is sent
 * anywhere. Every demo surface must show DEMO_LABEL.
 */

export const DEMO_LABEL = "Demonstration · fictional business, illustrative data";

export type DemoId = "receptionist" | "whatsapp" | "follow-up" | "crm";

export interface DemoMeta {
  id: DemoId;
  tab: string;
  title: string;
  summary: string;
  serviceHref: string;
  serviceLabel: string;
}

/** Opens a demo in the lab from elsewhere on the same page; `detail` is its DemoId. */
export const OPEN_DEMO_EVENT = "dev2scale:open-demo";

export const demoMeta: DemoMeta[] = [
  {
    id: "receptionist",
    tab: "AI receptionist",
    title: "An after-hours call, answered and booked.",
    summary:
      "A caller rings a clinic at 8:40pm. The AI receptionist answers, understands the request, checks a slot and books it — then sends the team a summary.",
    serviceHref: "/services/ai-systems",
    serviceLabel: "AI Systems",
  },
  {
    id: "whatsapp",
    tab: "WhatsApp qualification",
    title: "Qualify a WhatsApp lead in three taps.",
    summary:
      "Answer as the customer. The assistant asks what a salesperson would, scores the lead, and decides whether to alert the owner or start a nurture sequence.",
    serviceHref: "/services/ai-systems",
    serviceLabel: "AI Systems",
  },
  {
    id: "follow-up",
    tab: "Automated follow-up",
    title: "Follow-up that stops the moment they reply.",
    summary:
      "Choose when the lead replies and watch the sequence adapt: reminders pause, the conversation is routed to a person, and the CRM is updated.",
    serviceHref: "/services/automation",
    serviceLabel: "Automation",
  },
  {
    id: "crm",
    tab: "Enquiry → CRM",
    title: "From website form to CRM in one step.",
    summary:
      "Submit the sample enquiry. It is validated, recorded as a CRM contact, the owner is alerted on WhatsApp and the customer gets an instant acknowledgement.",
    serviceHref: "/services/automation",
    serviceLabel: "Automation",
  },
];

/* ---------------------------- AI receptionist ----------------------------- */

export interface CallLine {
  speaker: "caller" | "agent" | "system";
  text: string;
  /** Field captured at this point in the call. */
  capture?: { field: string; value: string };
}

export const receptionistScript = {
  business: "Lakeside Dental Care (fictional)",
  time: "8:40 pm · after hours",
  lines: [
    { speaker: "agent", text: "Good evening, Lakeside Dental Care. This is the clinic’s virtual assistant — how can I help?" },
    { speaker: "caller", text: "Hi, I’ve had a toothache since yesterday. Can I see someone tomorrow?" },
    {
      speaker: "agent",
      text: "I’m sorry to hear that. I can book you with the dentist tomorrow. May I have your name?",
      capture: { field: "Reason", value: "Toothache · 1 day" },
    },
    { speaker: "caller", text: "Riya Mehta.", capture: { field: "Name", value: "Riya Mehta" } },
    {
      speaker: "agent",
      text: "Thank you, Riya. Tomorrow I have 10:30 am or 4:15 pm. Which suits you?",
    },
    { speaker: "caller", text: "10:30 works.", capture: { field: "Slot", value: "Tomorrow · 10:30 am" } },
    {
      speaker: "agent",
      text: "Booked for 10:30 am tomorrow. I’ll send the confirmation and directions to this number on WhatsApp. Anything else?",
      capture: { field: "Status", value: "Booked" },
    },
    { speaker: "caller", text: "No, that’s all. Thanks!" },
    { speaker: "system", text: "Booking added to calendar · WhatsApp confirmation sent · Front desk notified with call summary" },
  ] satisfies CallLine[],
};

/* ------------------------- WhatsApp qualification ------------------------- */

export interface QualOption {
  label: string;
  score: number;
}

export interface QualQuestion {
  id: string;
  ask: string;
  options: QualOption[];
}

export const whatsappScript = {
  business: "Studio Arc Interiors (fictional)",
  opening: "Hi! Thanks for contacting Studio Arc Interiors. I’ll ask three quick questions so the right designer can help you.",
  questions: [
    {
      id: "scope",
      ask: "What are you planning?",
      options: [
        { label: "Full home interiors", score: 3 },
        { label: "One or two rooms", score: 2 },
        { label: "Just exploring ideas", score: 0 },
      ],
    },
    {
      id: "budget",
      ask: "Roughly what budget do you have in mind?",
      options: [
        { label: "₹5 lakh +", score: 3 },
        { label: "₹2–5 lakh", score: 2 },
        { label: "Under ₹2 lakh", score: 1 },
      ],
    },
    {
      id: "timeline",
      ask: "When would you like to start?",
      options: [
        { label: "This month", score: 3 },
        { label: "In 1–3 months", score: 2 },
        { label: "Not sure yet", score: 0 },
      ],
    },
  ] satisfies QualQuestion[],
  /** Score thresholds (max 9). */
  outcomes: {
    hot: {
      min: 7,
      label: "Hot lead",
      reply: "Perfect — a senior designer will call you within working hours today. Here’s a link to pick a site-visit slot.",
      action: "Owner alerted on WhatsApp with answers · site-visit link sent · CRM stage: Hot",
    },
    warm: {
      min: 4,
      label: "Warm lead",
      reply: "Great, thank you! I’ll share a few recent projects in your range, and a designer will follow up this week.",
      action: "Added to 5-day nurture sequence · CRM stage: Warm",
    },
    cold: {
      min: 0,
      label: "Early stage",
      reply: "No problem at all. I’ll send our ideas guide — reply any time when you’re ready to plan.",
      action: "Tagged ‘exploring’ · monthly newsletter · no sales call booked",
    },
  },
};

/* ---------------------------- Follow-up demo ------------------------------ */

export interface FollowUpStep {
  day: number;
  when: string;
  channel: "WhatsApp" | "Email" | "CRM" | "Team";
  message: string;
}

export const followUpSteps: FollowUpStep[] = [
  { day: 0, when: "Day 0 · instantly", channel: "WhatsApp", message: "Thanks for your enquiry — here’s what happens next." },
  { day: 1, when: "Day 1", channel: "WhatsApp", message: "Quick reminder with answers to the three most common questions." },
  { day: 3, when: "Day 3", channel: "Email", message: "A relevant example of past work and pricing guide." },
  { day: 5, when: "Day 5", channel: "WhatsApp", message: "Personal check-in: “Would a short call help?”" },
  { day: 7, when: "Day 7", channel: "CRM", message: "Marked ‘no response’ and moved to the monthly newsletter list." },
];

export const followUpReplyOptions = [
  { label: "Never replies", replyDay: null },
  { label: "Replies on Day 1", replyDay: 1 },
  { label: "Replies on Day 3", replyDay: 3 },
] as const;

/* ------------------------------ CRM demo ---------------------------------- */

export const crmDemo = {
  business: "Brightpath Coaching (fictional)",
  defaults: {
    name: "Arjun Kapoor",
    phone: "+91 90000 00000",
    interest: "Weekend batch",
    message: "Is there a demo class this Saturday?",
  },
  interests: ["Weekend batch", "Weekday batch", "One-to-one"],
  pipeline: [
    { id: "validate", label: "Validated", detail: "Required fields present · phone format OK · not a duplicate" },
    { id: "crm", label: "CRM contact created", detail: "Stage: New enquiry · Source: Website form" },
    { id: "alert", label: "Owner alerted", detail: "WhatsApp message to the admissions lead with the enquiry" },
    { id: "reply", label: "Customer acknowledged", detail: "Instant WhatsApp reply with demo-class timings" },
  ],
};
