/**
 * Service-page content. Each service has its own problem framing, deliverables,
 * use cases, approach, FAQs and a "feature" block chosen to prove that specific
 * service (a build, a demo, the case study…). Rendered by
 * components/sections/ServicePage.tsx.
 */

import type { PillarId } from "@/data/agency";
import type { FaqItem } from "@/data/home";

export type ServiceSlug =
  | "websites"
  | "ecommerce"
  | "automation"
  | "ai-systems"
  | "performance-marketing";

export type ServiceFeature =
  | "website-proof"
  | "ecommerce-proof"
  | "demo-follow-up"
  | "demo-voice"
  | "performance";

export interface ServiceContent {
  slug: ServiceSlug;
  pillar: PillarId;
  name: string;
  /** One line for menus and cards. */
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  hero: { eyebrow: string; title: string; accent: string; intro: string };
  problem: { title: string; intro: string; points: { title: string; body: string }[] };
  deliverables: { title: string; items: { title: string; body: string }[] };
  /** Plain-English answers to "can I trust it?", shown beside the demo. */
  assurances?: { title: string; body: string }[];
  useCases: { title: string; items: { who: string; what: string }[] };
  approach: { title: string; steps: { title: string; body: string }[] };
  feature: ServiceFeature;
  faqs: FaqItem[];
  related: ServiceSlug[];
  cta: { title: string; body: string };
}

export const services: ServiceContent[] = [
  /* ------------------------------------------------------------------------ */
  {
    slug: "websites",
    pillar: "build",
    name: "Websites",
    tagline: "Business websites and landing pages built to bring in enquiries.",
    metaTitle: "Business Website Development",
    metaDescription:
      "Fast, responsive business websites and landing pages for D2C brands, SMEs and service firms, built to turn visitors into enquiries you can track.",
    hero: {
      eyebrow: "Build · Websites",
      title: "Websites that turn visitors into",
      accent: "enquiries.",
      intro:
        "A website is often the first serious look a customer takes at your business. We design and build sites that explain what you do in seconds, look established on every phone, and make it easy to call, WhatsApp or enquire.",
    },
    problem: {
      title: "Most business websites are brochures nobody acts on.",
      intro:
        "The usual story: a site built years ago, slow on mobile, with a contact page buried three clicks deep and no way to tell whether it brings in a single customer.",
      points: [
        {
          title: "It doesn’t say what you do",
          body: "Visitors can’t tell in five seconds who you help and why you’re different, so they leave.",
        },
        {
          title: "It’s hard to contact you",
          body: "No click-to-call, no WhatsApp, a form that may or may not reach anyone.",
        },
        {
          title: "You can’t measure it",
          body: "No analytics or conversion tracking, so you can’t connect the site to enquiries or advertising.",
        },
      ],
    },
    deliverables: {
      title: "What we deliver",
      items: [
        {
          title: "Positioning & page structure",
          body: "We work out what each page must answer and in what order, before any design.",
        },
        {
          title: "Responsive design",
          body: "Premium, mobile-first design that matches your brand and reads well on an entry-level phone.",
        },
        {
          title: "Enquiry routes",
          body: "Click-to-call, WhatsApp, contact forms and maps placed where people decide to act.",
        },
        {
          title: "Tracking foundations",
          body: "Analytics, Meta Pixel and lead-conversion events so future marketing can be measured.",
        },
        {
          title: "Speed & SEO structure",
          body: "Clean markup, metadata and performance basics so the site loads fast and can be found.",
        },
        {
          title: "Launch & support",
          body: "Deployment, domain connection, SSL and 30 days of post-launch support.",
        },
      ],
    },
    useCases: {
      title: "Typical projects",
      items: [
        { who: "A growing brand running ads", what: "A focused landing page that matches the ad and captures the lead." },
        { who: "A service firm or consultancy", what: "A site that builds trust, answers objections and books consultations." },
        { who: "An established SME", what: "A redesign that replaces an outdated site without losing what works." },
        { who: "A retailer or showroom", what: "A clean presence with location, timings, WhatsApp and a product showcase." },
      ],
    },
    approach: {
      title: "How a website project runs",
      steps: [
        { title: "Discovery", body: "Your customers, offer, competitors and the actions you want visitors to take." },
        { title: "Structure & content", body: "Sitemap, page outlines and messaging — agreed before design." },
        { title: "Design approval", body: "Full visual design for review. Development starts after you approve." },
        { title: "Build & test", body: "Responsive build, forms, tracking and speed checks on real devices." },
        { title: "Launch & hand-over", body: "Go live, connect the domain, verify enquiry routes, show you around." },
      ],
    },
    feature: "website-proof",
    faqs: [
      {
        question: "How is a website project scoped?",
        answer:
          "By the pages, features and integrations it needs. After a free call you get a written proposal with the scope, timeline and investment fixed before anything starts. If a smaller project would do the job, we’ll say so.",
      },
      {
        question: "Do I need to provide the content?",
        answer:
          "You know your business best, so we’ll need your input — services, photos, contact details. We structure the pages and refine the copy so it reads clearly. Professional photography and video are not included.",
      },
      {
        question: "Can I update the website myself?",
        answer:
          "We discuss this during scoping. Where you need to edit content regularly, we set the site up so routine updates don’t require a developer.",
      },
      {
        question: "Are domain and hosting included?",
        answer:
          "Domain purchase and hosting are paid separately and held in your name. We handle deployment and connect the domain for you.",
      },
    ],
    related: ["ecommerce", "performance-marketing", "automation"],
    cta: {
      title: "Planning a new website or a redesign?",
      body: "Tell us about the business and what the site needs to do. We’ll recommend the right scope — and say so if a smaller project is enough.",
    },
  },

  /* ------------------------------------------------------------------------ */
  {
    slug: "ecommerce",
    pillar: "build",
    name: "eCommerce",
    tagline: "Online stores set up to sell — catalogue, checkout, payments and tracking.",
    metaTitle: "eCommerce Website Development",
    metaDescription:
      "eCommerce store development for D2C, fashion, jewellery and product brands in India — catalogue, checkout, payments, shipping and conversion tracking.",
    hero: {
      eyebrow: "Build · eCommerce",
      title: "Online stores built to",
      accent: "sell, not just list.",
      intro:
        "We set up the full store — catalogue, cart, checkout, payments, shipping and tracking — so you can take orders directly, understand where buyers drop off, and run campaigns that point somewhere worth landing.",
    },
    problem: {
      title: "Selling only through DMs and marketplaces caps your growth.",
      intro:
        "Taking orders over Instagram messages works until it doesn’t. Marketplaces bring traffic but take margin and own the customer relationship.",
      points: [
        {
          title: "Orders handled by hand",
          body: "Prices, sizes and payment details typed out in chat for every single buyer.",
        },
        {
          title: "Checkout friction",
          body: "Slow pages, too many steps or missing payment options lose buyers at the last moment.",
        },
        {
          title: "No view of the funnel",
          body: "Without add-to-cart and checkout tracking you can’t tell whether ads or the store are the problem.",
        },
      ],
    },
    deliverables: {
      title: "What we deliver",
      items: [
        {
          title: "Store architecture",
          body: "Products, collections, navigation, cart and checkout designed around how your customers shop.",
        },
        {
          title: "Payments & shipping",
          body: "Payment gateway, shipping, order and inventory setup ready for real orders.",
        },
        {
          title: "Catalogue setup",
          body: "Products uploaded with clean structure, plus training so your team can add more.",
        },
        {
          title: "Conversion tracking",
          body: "Analytics and pixel events for view, add-to-cart, checkout and purchase.",
        },
        {
          title: "Integrations",
          body: "Discounts, WhatsApp and social integrations so the store connects to how you already sell.",
        },
        {
          title: "Launch support",
          body: "30 days of premium post-launch support while the first orders come in.",
        },
      ],
    },
    useCases: {
      title: "Who this is for",
      items: [
        { who: "Fashion & jewellery brands", what: "Move repeat buyers from DMs to a proper store with checkout." },
        { who: "D2C product brands", what: "Own the customer relationship and the data, not just the marketplace listing." },
        { who: "Lifestyle brands", what: "A store that looks as considered as the product photography." },
        { who: "Retailers going online", what: "An online catalogue and orders without rebuilding the business." },
      ],
    },
    approach: {
      title: "How a store build runs",
      steps: [
        { title: "Catalogue & operations", body: "Products, variants, pricing, shipping zones, payment preferences." },
        { title: "Platform & scope", body: "Platform and paid apps agreed in writing, including running costs." },
        { title: "Design approval", body: "Home, collection, product and cart designs reviewed before build." },
        { title: "Build & test orders", body: "Store setup, integrations, tracking and end-to-end test orders." },
        { title: "Launch & training", body: "Go live, admin training, and support through the first weeks." },
      ],
    },
    feature: "ecommerce-proof",
    faqs: [
      {
        question: "Which platform do you build on?",
        answer:
          "We recommend the platform during scoping based on your catalogue, budget and how much you want to manage yourself. Platform subscriptions, premium themes and paid apps are confirmed in the proposal and billed to you directly.",
      },
      {
        question: "How is a store project quoted?",
        answer:
          "On catalogue size, integrations and design depth. The proposal fixes scope and investment before work starts, and lists payment-gateway charges, shipping-partner fees and platform subscriptions separately because you pay those providers directly.",
      },
      {
        question: "How many products do you upload?",
        answer:
          "The number is agreed in the proposal based on your catalogue. Additional uploads are quoted separately, and we train your team to add products themselves.",
      },
      {
        question: "Can you also run ads for the store?",
        answer:
          "Yes. A growth retainer covers product, audience and creative testing, retargeting and checkout analysis. Ad spend is separate.",
      },
    ],
    related: ["performance-marketing", "websites", "automation"],
    cta: {
      title: "Ready to take orders properly?",
      body: "Share your catalogue size, how you sell today and where you want to be. We’ll come back with a scoped proposal.",
    },
  },

  /* ------------------------------------------------------------------------ */
  {
    slug: "automation",
    pillar: "automate",
    name: "Automation",
    tagline: "Workflows that capture, route and follow up on every lead automatically.",
    metaTitle: "Business Process & WhatsApp Automation",
    metaDescription:
      "WhatsApp automation, lead capture, automated follow-ups and CRM integration for growing SMEs and D2C brands. Less repetitive work, fewer missed leads.",
    hero: {
      eyebrow: "Automate · Workflows",
      title: "Take the repetitive work",
      accent: "off your team’s plate.",
      intro:
        "We connect your website, WhatsApp, forms, spreadsheets and CRM so enquiries are captured, recorded, routed and followed up without anyone copying and pasting — built on tools like n8n that you own.",
    },
    problem: {
      title: "Growth stalls when every lead depends on someone remembering.",
      intro:
        "Most growing teams run on WhatsApp, a spreadsheet and memory. It works at ten leads a week. At fifty, things start slipping through.",
      points: [
        {
          title: "Leads in five places",
          body: "Website forms in email, ad leads in Meta, chats on WhatsApp — and no single list.",
        },
        {
          title: "Follow-up depends on memory",
          body: "One reply, then nothing. Interested buyers go cold because nobody chased.",
        },
        {
          title: "Admin eats the day",
          body: "Copying details, sending the same messages, updating sheets — every single day.",
        },
      ],
    },
    deliverables: {
      title: "What we automate",
      items: [
        {
          title: "Lead capture",
          body: "Website forms, Meta lead ads and WhatsApp enquiries collected into one place automatically.",
        },
        {
          title: "Instant acknowledgement",
          body: "An immediate, on-brand reply on WhatsApp or email so the customer knows they were heard.",
        },
        {
          title: "Follow-up sequences",
          body: "Timed reminders that stop as soon as the lead replies, then hand over to a person.",
        },
        {
          title: "CRM & sheet sync",
          body: "Every lead, status and note written to your CRM or Google Sheet without manual entry.",
        },
        {
          title: "Team alerts",
          body: "The right person notified on WhatsApp, email or Slack when a lead needs attention.",
        },
        {
          title: "Booking & reminders",
          body: "Appointment links, confirmations and reminders that reduce back-and-forth and no-shows.",
        },
      ],
    },
    useCases: {
      title: "Where automation pays off first",
      items: [
        { who: "Website enquiry → CRM", what: "Form submitted, contact created, owner alerted, customer acknowledged." },
        { who: "Meta lead ads", what: "Leads pulled instantly, contacted on WhatsApp, logged with campaign source." },
        { who: "Appointment businesses", what: "Booking confirmations and reminders sent without staff involvement." },
        { who: "Sales teams", what: "Daily summary of new, contacted and stalled leads sent every morning." },
      ],
    },
    approach: {
      title: "How we build automations",
      steps: [
        { title: "Map the process", body: "We document how work happens today — every step, tool and hand-off." },
        { title: "Pick what to automate", body: "Repetitive, rule-based steps first. Judgement stays with your team." },
        { title: "Build in your accounts", body: "Workflows run in tools you own, with credentials you control." },
        { title: "Test with real cases", body: "We run real enquiries through before switching anything on." },
        { title: "Monitor & adjust", body: "Error alerts and a review once the workflow has run for a while." },
      ],
    },
    feature: "demo-follow-up",
    faqs: [
      {
        question: "What tools do you use?",
        answer:
          "Mostly n8n for workflows, the WhatsApp Business platform for messaging, and whatever CRM or spreadsheet you already use. We choose tools you can own and that won’t lock you in.",
      },
      {
        question: "Can you automate our existing workflow?",
        answer:
          "Usually, yes. If the tools involved have an API, webhook or integration, we can connect them. We confirm what’s practical during scoping, before you commit.",
      },
      {
        question: "How is automation quoted?",
        answer:
          "Automation is quoted per project after a scoping call, based on the workflows, tools and volume. Third-party running costs, such as messaging fees, are listed separately and billed to your accounts.",
      },
      {
        question: "What happens if something breaks?",
        answer:
          "We build in error notifications so failures are visible, not silent. Support terms after launch are agreed in the proposal.",
      },
      {
        question: "Can you work with our existing CRM?",
        answer:
          "In most cases. If your CRM or tool has an API, webhook or native integration, we can connect enquiries, conversations and bookings to it. We confirm compatibility during scoping, before you commit.",
      },
    ],
    related: ["ai-systems", "websites", "performance-marketing"],
    cta: {
      title: "Which part of your week should run itself?",
      body: "Walk us through how an enquiry moves through your business today. We’ll point out what can be automated and what should stay human.",
    },
  },

  /* ------------------------------------------------------------------------ */
  {
    slug: "ai-systems",
    pillar: "automate",
    name: "AI Systems",
    tagline: "AI receptionists, voice agents and qualification that answer customers instantly.",
    metaTitle: "AI Voice Agents & Receptionists for Business",
    metaDescription:
      "AI voice agents that answer calls, ring enquiries back in Hindi or English, qualify leads and book visits, with a human hand-off. Watch a real demo call.",
    hero: {
      eyebrow: "Automate · AI systems",
      title: "An AI voice agent that answers",
      accent: "when your team can’t.",
      intro:
        "We build AI agents that answer calls, ring new enquiries back, reply on WhatsApp, understand what the customer needs, ask the right qualifying questions, book appointments and hand the conversation to your team with full context.",
    },
    problem: {
      title: "Customers expect an answer now. Your team can’t always give one.",
      intro:
        "Calls arrive during appointments, after hours and on Sundays. Messages pile up. Each unanswered enquiry is a customer deciding whether to try someone else.",
      points: [
        {
          title: "Calls that ring out",
          body: "Busy lines, lunch breaks and evenings — the phone is often not answered when it matters.",
        },
        {
          title: "The same ten questions",
          body: "Timings, prices, location, availability — answered by hand, again and again.",
        },
        {
          title: "Unqualified conversations",
          body: "Your best people spend time on enquiries that were never going to buy.",
        },
      ],
    },
    deliverables: {
      title: "What we build",
      items: [
        {
          title: "AI voice receptionist",
          body: "Answers calls in natural language, handles common questions and takes bookings or messages.",
        },
        {
          title: "WhatsApp AI assistant",
          body: "Replies to WhatsApp enquiries instantly, shares the right information and qualifies interest.",
        },
        {
          title: "AI calling agent",
          body: "Calls new enquiries back, asks about need, budget and timeline, and agrees a time for your team.",
        },
        {
          title: "Booking & hand-off",
          body: "Books into your calendar, or alerts a person with a summary when a human should take over.",
        },
        {
          title: "Knowledge from your business",
          body: "Grounded in your services, prices and policies — and told what it must not answer.",
        },
        {
          title: "Logging to your CRM",
          body: "Transcripts, summaries and outcomes recorded so nothing is lost.",
        },
      ],
    },
    assurances: [
      {
        title: "Speed",
        body: "It picks up when the call or message arrives, evenings and Sundays included. You test it with us before customers do.",
      },
      {
        title: "Guardrails",
        body: "It answers only from information you have approved, and it is told what it must not answer.",
      },
      {
        title: "Handover",
        body: "When a person is needed, your team gets an alert with a summary, so the customer doesn’t have to start again.",
      },
    ],
    useCases: {
      title: "Good fits for AI",
      items: [
        { who: "Real estate & builders", what: "Call every enquiry back, then qualify budget, location and timeline before a site visit." },
        { who: "Clinics & salons", what: "Answer calls, check availability and book appointments 24/7." },
        { who: "Education & coaching", what: "Answer course questions and book counselling calls." },
        { who: "Retail & wholesale", what: "Handle stock, price and bulk-order enquiries on WhatsApp." },
      ],
    },
    approach: {
      title: "How we build AI systems responsibly",
      steps: [
        { title: "Define the job", body: "Exactly what the agent handles, and what it must pass to a person." },
        { title: "Write the knowledge", body: "Your services, prices, policies and tone — reviewed by you." },
        { title: "Build & connect", body: "Telephony or WhatsApp, calendar and CRM, in accounts you own." },
        { title: "Test hard cases", body: "Angry callers, off-topic questions, unclear requests — before launch." },
        { title: "Review transcripts", body: "Real conversations reviewed after launch to improve answers." },
      ],
    },
    feature: "demo-voice",
    faqs: [
      {
        question: "Can the AI voice agent speak Hindi?",
        answer:
          "Yes. The demo call on this page is in Hindi. That agent is also set up to switch to Marathi if the customer does. For any language, we test real conversations with you before it speaks to a customer.",
      },
      {
        question: "Can it call people who enquired online?",
        answer:
          "Yes. When someone fills in your form or ad, the agent can call them back, ask your questions and pass the answers to your team. We set it up to call people who have enquired with you, not cold lists.",
      },
      {
        question: "Will customers know they are talking to AI?",
        answer:
          "We recommend the agent introduces itself as an assistant. It is designed to be helpful and clear, and to hand over to a person whenever the customer asks or the request is outside its job.",
      },
      {
        question: "What if the AI gives a wrong answer?",
        answer:
          "We restrict the agent to your approved information, instruct it to escalate when unsure, and review transcripts after launch. AI systems are not perfect, so we design them with hand-off and oversight built in.",
      },
      {
        question: "Does it work in Hindi?",
        answer:
          "Modern speech and language models support Hindi and many Indian languages. We test the languages your customers actually use during scoping before recommending a setup.",
      },
      {
        question: "How is an AI system quoted?",
        answer:
          "AI systems are custom-scoped. You get a fixed project fee in the proposal; AI, telephony and messaging usage is billed by those providers to your own accounts and estimated up front.",
      },
    ],
    related: ["automation", "websites", "performance-marketing"],
    cta: {
      title: "Where are you losing customers to unanswered calls or messages?",
      body: "Tell us how calls and enquiries come in today. We’ll tell you honestly whether an AI agent is the right fix.",
    },
  },

  /* ------------------------------------------------------------------------ */
  {
    slug: "performance-marketing",
    pillar: "grow",
    name: "Performance Marketing",
    tagline: "Meta and Google campaigns judged on enquiries and sales, not clicks.",
    metaTitle: "Performance Marketing & Meta Ads Management",
    metaDescription:
      "Meta Ads and Google Ads management for D2C brands, SMEs and service firms: strategy, creative testing, conversion tracking and monthly reporting.",
    hero: {
      eyebrow: "Grow · Performance marketing",
      title: "Optimise for customers,",
      accent: "not clicks.",
      intro:
        "We plan, run and optimise Meta and Google campaigns around what actually matters to the business — enquiries, calls, orders and sales — and connect them to landing pages and follow-up that convert.",
    },
    problem: {
      title: "Most ad budgets are spent without a clear link to sales.",
      intro:
        "Boosted posts, broad audiences and reports full of reach and impressions. Meanwhile nobody can say how many customers last month’s spend brought in.",
      points: [
        {
          title: "Measuring the wrong thing",
          body: "Likes and clicks look good in a report but don’t pay salaries.",
        },
        {
          title: "Ads sent to the wrong place",
          body: "A great ad that lands on a slow homepage or an unattended inbox loses the sale.",
        },
        {
          title: "No testing rhythm",
          body: "The same audience and creative run for months with no plan to find something better.",
        },
      ],
    },
    deliverables: {
      title: "What we deliver",
      items: [
        {
          title: "Campaign strategy",
          body: "Objectives, audiences, budget allocation and funnel stages planned around your customer.",
        },
        {
          title: "Setup & tracking",
          body: "Meta Ads or Google Ads setup with conversion and lead tracking that connects to results.",
        },
        {
          title: "Creative & copy support",
          body: "Ad angles, copy and creative direction, tested systematically.",
        },
        {
          title: "Optimisation",
          body: "Ongoing monitoring of audiences, creatives, offers and placements.",
        },
        {
          title: "Landing-page analysis",
          body: "Where the click lands matters — we review and recommend improvements.",
        },
        {
          title: "Monthly reporting",
          body: "Plain-language reports on spend, enquiries, cost per result and what we’ll change next.",
        },
      ],
    },
    useCases: {
      title: "Typical engagements",
      items: [
        { who: "D2C & eCommerce brands", what: "Prospecting, retargeting and catalogue campaigns tied to purchases." },
        { who: "Service firms", what: "Lead-generation campaigns feeding a qualification and follow-up flow." },
        { who: "Retailers & showrooms", what: "Campaigns that bring nearby customers in for an offer or a new collection." },
        { who: "New advertisers", what: "A structured first campaign to learn what works before scaling." },
      ],
    },
    approach: {
      title: "Our optimisation loop",
      steps: [
        { title: "Understand", body: "Your customer, offer, margins, competitors and what a good lead is worth." },
        { title: "Track", body: "Conversion events in place before spend goes out." },
        { title: "Launch", body: "Focused campaigns with a clear test plan." },
        { title: "Learn", body: "Read results weekly: audiences, creatives, cost per enquiry." },
        { title: "Scale or stop", body: "Put budget behind what works; cut what doesn’t." },
      ],
    },
    feature: "performance",
    faqs: [
      {
        question: "Is advertising spend included in your fee?",
        answer:
          "No. Our management fee covers our work and is agreed in the proposal. Ad spend is paid directly to Meta or Google from your own ad account.",
      },
      {
        question: "Which platforms do you manage?",
        answer:
          "Meta Ads (Facebook and Instagram) and Google Ads. We recommend the platform based on how your customers search and buy.",
      },
      {
        question: "Can you guarantee results?",
        answer:
          "No honest agency can guarantee sales from advertising — results depend on the offer, market, budget and what happens after the click. We commit to a clear plan, transparent reporting and steady optimisation.",
      },
      {
        question: "How do payments work?",
        answer: "The management fee is a monthly retainer paid in advance.",
      },
      {
        question: "Do you manage advertising?",
        answer:
          "Yes. Our growth retainers cover Meta Ads or Google Ads setup, audience research, creative and copy support, optimisation and monthly reporting, focused on enquiries and sales rather than clicks.",
      },
    ],
    related: ["websites", "ecommerce", "automation"],
    cta: {
      title: "Want your ad spend to show up as customers?",
      body: "Tell us what you sell, who buys it and what you’ve tried. We’ll recommend where to start — or tell you what to fix first.",
    },
  },
];

export function getService(slug: ServiceSlug): ServiceContent {
  const service = services.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}
