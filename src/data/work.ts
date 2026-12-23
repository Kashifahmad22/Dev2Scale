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
import type { Evidence } from "@/data/agency";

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

export interface Decision {
  title: string;
  body: string;
  /** The obvious other route. With one, the decision renders as a callout card. */
  alternative?: string;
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
  /** Journey touchpoints (data/journey.ts) this work strengthens. */
  touchpoints: string[];
  capabilities: string[];
  /** Contextual contact link; the wording is always primaryCta.label. */
  ctaHref: string;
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
    ctaHref: "/contact?need=websites",
  } satisfies ProjectSummary,
  liveUrl: "https://gharbeyond.com",
  /** Where the screenshots come from; shown under the gallery. */
  captureSource: "live site, captured Dec 2026",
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
      alternative: "A contact form that emails a shared inbox",
      body: "The planner hands off to WhatsApp — the channel the team works in all day — with every answer pre-filled. Arriving from a destination page pre-selects that destination.",
    },
    {
      title: "Prices shown, with the honest caveat",
      alternative: "Hide prices behind “contact us”",
      body: "“Starts from” figures on every card help visitors self-qualify; each package says pricing is confirmed for the traveller’s dates, so nobody feels baited.",
    },
    {
      title: "Content the agency can extend",
      alternative: "Hard-code every trip into its own page",
      body: "Destinations and packages live in two data files. Adding a trip is one new entry and an image — no rebuild of the design.",
    },
    {
      title: "Fast, simple, cheap to run",
      body: "A static multi-page site with no framework and no build step, hosted on Vercel, with page titles, a sitemap and robots file for search.",
    },
  ] satisfies Decision[],
  demonstrates: [
    "We design for the enquiry, not just the homepage: the site is built around the moment a visitor decides to ask.",
    "We connect the website to how the business actually replies — here, WhatsApp.",
    "We ship complete, launched work that the client can keep updating.",
  ],
  honesty:
    "We don’t publish traffic, enquiry or booking numbers for this site — none have been measured and shared with us. What you see is the work itself, live at gharbeyond.com.",
};

/* -------------------------------------------------------------------------- */
/* PSH Sarees & Ethnic Wear — eCommerce store                                 */
/* -------------------------------------------------------------------------- */

/**
 * Same owner as Patna Fashion (confirmed by the user): a sister brand selling
 * sarees and ethnic wear online. Built, not yet launched — the store's own
 * contact page still says "coming soon" and its domain isn't connected.
 * Every fact below is read off the store itself. No sales, order or traffic
 * figures exist, and the Patna Fashion campaign result is NOT this store's.
 */
const psh = (name: string) => `/images/work/psh-sarees/${name}.webp`;

export const pshStore = {
  summary: {
    slug: "psh-sarees",
    href: "/work/psh-sarees",
    client: "PSH Sarees & Ethnic Wear",
    category: "eCommerce store",
    status: "client-project",
    headline: "An online saree store, built so a buyer can go from browsing to paying without a single message.",
    dek: "We designed and built the online store for PSH (Patna Saree Handloom), the saree and ethnic-wear sister brand of Patna Fashion. Catalogue, filters, festive collections, Razorpay checkout and the admin behind it, and we run Meta campaigns for both brands.",
    touchpoints: ["Discover", "Visit", "Enquire"],
    capabilities: ["Store design", "Catalogue structure", "Filters & collections", "Cart & checkout", "Razorpay payments", "Store admin", "Meta campaigns"],
    ctaHref: "/contact?need=ecommerce",
  } satisfies ProjectSummary,
  /** Where the store is reachable today (preview deployment). */
  previewUrl: "https://frontend-omega-red-85.vercel.app/",
  /** The store's own domain (shown in frames and labels). */
  displayDomain: "patnasarihandloom.com",
  /**
   * false until the domain resolves to the store: links keep pointing at
   * `previewUrl`, and the label says the domain is launching.
   */
  domainLive: false,
  launchStatus: "Built · launching soon",
  /** Where the screenshots come from; shown under the gallery. */
  captureSource: "preview build, captured Dec 2026",
  facts: [
    { label: "Client", value: "PSH Sarees & Ethnic Wear · sister brand of Patna Fashion" },
    { label: "What we did", value: "Store design and development" },
    { label: "Payments", value: "Razorpay: UPI, cards and netbanking · hosted on Vercel" },
    { label: "Status", value: "Built · launching soon at patnasarihandloom.com" },
  ],
  hero: {
    desktop: { src: psh("home-desktop"), alt: "PSH Sarees & Ethnic Wear homepage: “The wedding edit — Elegance redefined” beside a bride in a red and gold dupatta, with a Shop wedding wear button.", ...DESKTOP },
    mobile: { src: psh("home-mobile"), alt: "PSH homepage on a phone.", ...MOBILE },
  },
  context:
    "PSH is the saree and ethnic-wear brand from the owner of Patna Fashion, the menswear showroom in Begusarai. Banarasi, Kanjivaram, Tussar and art-silk sarees and bridal lehengas, with suits and kurtis planned as the catalogue grows.",
  challenge: [
    "A showroom sells to whoever walks in. Sarees sell to buyers across India, and most of them will never visit the shop.",
    "Saree buyers shop by occasion, fabric and budget, not by product code. The store has to let them narrow a catalogue the way they already think about it.",
    "Ordering over chat means typing prices, sizes and payment details for every buyer. The store had to take the order and the payment by itself.",
  ],
  walkthrough: [
    {
      id: "home",
      stage: "Discover",
      title: "A storefront that opens on the occasion",
      body: "The homepage leads with the wedding edit and festive messaging, with search for sarees, fabrics and colours always in reach.",
      shot: { src: psh("home-desktop"), alt: "PSH homepage hero: the wedding edit, Elegance redefined.", ...DESKTOP },
    },
    {
      id: "browse",
      stage: "Visit",
      title: "Shop by category and by occasion",
      body: "Category circles for sarees, lehengas and each fabric, then occasion edits: wedding, festive, haldi and mehendi. Lines not stocked yet say “Coming soon” rather than leading to empty pages.",
      shot: { src: psh("browse-desktop"), alt: "Shop by Category circles (sarees, lehengas, raw silk, velvet and net, organza, art silk) and Shop by Occasion tiles (festive ready, haldi and mehendi).", ...DESKTOP },
    },
    {
      id: "price",
      stage: "Visit",
      title: "Four budgets, one tap each",
      body: "Everyday drapes under ₹1,500 up to heirloom and bridal from ₹10,000: a buyer can start from what they want to spend.",
      shot: { src: psh("price-desktop"), alt: "Shop by Price tiles: Under ₹1,500, ₹1,500–₹3,999, ₹4,000–₹9,999 and ₹10,000 & above, above the New Arrivals row.", ...DESKTOP },
    },
    {
      id: "collection",
      stage: "Visit",
      title: "Filters that match how sarees are bought",
      body: "Category, fabric, colour, occasion and price, with sorting. Here, the ₹1,500–₹3,999 band, sorted from low to high.",
      shot: { src: psh("collection-desktop"), alt: "Shop page filtered to ₹1,500–₹3,999 with a Refine your search panel (category, fabric, colour, occasion) and saree product cards.", ...DESKTOP },
    },
    {
      id: "product",
      stage: "Enquire",
      title: "A product page that answers the last questions",
      body: "Price inclusive of taxes, stock status, a delivery check by PIN code, fabric details and how payment works, then Add to cart or Buy now.",
      shot: { src: psh("product-desktop"), alt: "Navy Blue Banarasi Silk Saree product page: ₹6,250, in stock, quantity, delivery check by PIN code, Add to cart and Buy now.", ...DESKTOP },
    },
    {
      id: "cart",
      stage: "Enquire",
      title: "A bag with the total, shipping included",
      body: "Flat ₹50 shipping shown before checkout, so the total payable holds no surprise. Checkout takes UPI, cards or netbanking through Razorpay.",
      shot: { src: psh("cart-desktop"), alt: "Shopping bag with one saree: subtotal ₹6,250, shipping ₹50, total payable ₹6,300, and a Continue to secure checkout button.", ...DESKTOP },
    },
  ],
  mobile: [
    { src: psh("home-mobile"), alt: "PSH homepage on a phone.", ...MOBILE, caption: "Storefront" },
    { src: psh("collection-mobile"), alt: "Filtered saree listing on a phone, with Filters and sort buttons.", ...MOBILE, caption: "Filters" },
    { src: psh("product-mobile"), alt: "Product page on a phone with a sticky price, Add to cart and Buy now bar.", ...MOBILE, caption: "Product" },
  ] satisfies Shot[],
  festive: {
    src: psh("festive-desktop"),
    alt: "Diwali festive collection page: a Diwali banner and three sarees from the catalogue, with filters.",
    ...DESKTOP,
    caption: "Festive collections for Dhanteras, Diwali and Chhath: one page per festival to point campaigns at.",
  } satisfies Shot,
  /** PSH's own Meta ad account (pasted screenshot P4, 7 Dec 2026). */
  ads: {
    period: "account lifetime to 7 Dec 2026",
    figures: [
      { value: "92", label: "calls placed from the three ad sets shown", evidence: "verified", note: "51 + 30 + 11. The screenshot shows 6 of the account’s 23 ad sets; others aren’t counted." },
      { value: "₹1,517", label: "spent on those three ad sets", evidence: "verified", note: "₹727.21 + ₹450.68 + ₹339.44." },
      { value: "₹14.26", label: "lowest cost per call placed (wholesale ad set)", evidence: "verified", note: "Retail detailed targeting ran at ₹30.86 per call." },
    ] satisfies Figure[],
    rows: [
      { name: "Wholesale promotion", calls: "51", cost: "₹14.26", spent: "₹727.21" },
      { name: "Begusarai saree · wholesale, general targeting", calls: "30", cost: "₹15.02", spent: "₹450.68" },
      { name: "Saree retail · detailed targeting", calls: "11", cost: "₹30.86", spent: "₹339.44" },
    ],
    chhath:
      "A Chhath Puja lead campaign for PSH also ran from the showroom’s ad account: 64 calls placed at ₹17.74 each (₹1,135.58 spent). It is already counted in that account’s 445 calls, so it isn’t added here.",
    caveat:
      "A call placed is a buyer tapping the ad’s Call button, not an answered call or a sale. These ads asked buyers to call the shop, so none of this is store traffic or store revenue.",
    shot: {
      src: psh("ads-manager-adsets"),
      alt: "Meta Ads Manager, ad sets view for the Patna Sari Handloom account: wholesale promotion 51 calls placed at ₹14.26 (₹727.21 spent), Begusarai saree general targeting wholesale 30 calls at ₹15.02 (₹450.68), saree retail detailed targeting 11 calls at ₹30.86 (₹339.44); other ad sets ₹0.",
      width: 1655,
      height: 347,
      caption: "Meta Ads Manager, PSH account, ad sets view. Cropped to the table; numbers unedited. Account details removed.",
    } satisfies Shot,
  },
  /** The admin we built with the store (screenshots supplied by the owner, Dec 2026). */
  admin: {
    intro:
      "The owner runs the store from an admin we built with it: products and variants, orders and payment exceptions, reviews, subscribers, storefront settings and a launch checklist. No developer needed to change a price or a policy.",
    desktop: [
      {
        src: psh("admin-dashboard"),
        alt: "PSH store admin dashboard: 30-day revenue, orders, average order value and pieces sold, a sales chart, and a Needs attention list (orders to pack, returns, payments to review, low and out-of-stock variants).",
        width: 1700,
        height: 865,
        caption: "Dashboard. The figures are the store’s first pre-launch order, shown as captured. They aren’t a result.",
      },
      {
        src: psh("admin-stock"),
        alt: "Admin panels: best sellers, low-stock variants with SKUs and units left, and orders by status with published, draft and archived product counts.",
        width: 1245,
        height: 488,
        caption: "Best sellers, low-stock alerts by variant, and orders by status.",
      },
    ] satisfies Shot[],
    mobile: [
      { src: psh("admin-nav-mobile"), alt: "Store admin menu on a phone: dashboard, add product, products, orders, payment exceptions, reviews, subscribers, storefront settings.", width: 296, height: 745, caption: "Admin menu" },
      { src: psh("admin-products-mobile"), alt: "Products list in the admin on a phone, each with price, MRP, stock, variants and Edit, Unpublish and Archive buttons.", width: 337, height: 737, caption: "Products" },
    ] satisfies Shot[],
  },
  decisions: [
    {
      title: "Built to be the place ads point to",
      alternative: "Send every campaign to the homepage",
      body: "Festive collection pages (Dhanteras, Diwali, Chhath) and price bands give each campaign a landing page that matches its message, instead of the homepage.",
    },
    {
      title: "Pay online, no chat needed",
      alternative: "Take orders and payment details over chat",
      body: "Razorpay takes UPI, cards and netbanking at checkout, so a buyer can order without messaging the shop first.",
    },
    {
      title: "Honest about what’s not there yet",
      alternative: "Publish empty category pages",
      body: "Suits and kurtis are marked “Coming soon”, and product details are shown as supplied, so nobody lands on an empty page.",
    },
    {
      title: "Built for the phone",
      body: "Filters in a drawer, swipeable product photos and a sticky Add to cart bar, so the whole path works on a small screen.",
    },
  ] satisfies Decision[],
  demonstrates: [
    "We build stores around how a category is actually bought: occasion, fabric and budget for sarees.",
    "We give campaigns somewhere worth landing: a page per festival and per price band.",
    "We connect the build to the growth work: we’ve run Meta campaigns for the saree brand and the same owner’s showroom.",
  ],
  honesty:
    "The store is built and launching soon, so there are no store sales or traffic figures to report, and we don’t claim any. The ad numbers above are calls placed from PSH’s Meta ads, not store orders. The ₹2 lakh+ figure on this site belongs to the Patna Fashion showroom’s Durga Puja campaign, not to this store.",
};

/** Link copy: the domain once it is live; until then, an honest preview label. */
export const pshLinkText = pshStore.domainLive ? `Visit ${pshStore.displayDomain}` : "View the store preview";
export const pshLinkLabel = pshStore.domainLive
  ? pshStore.displayDomain
  : `Launching at ${pshStore.displayDomain} · preview link for now`;
export const pshFrameUrl = pshStore.displayDomain;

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
    ctaHref: "/contact?need=marketing",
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
  /**
   * Campaign delivery figures from the founder's content brief (23 Dec 2026).
   * 138 calls at ₹14.11 is about ₹1,950, consistent with the ≈ ₹2,000 spend.
   * No Ads Manager export for these dates is on file, so they are not "verified".
   */
  campaign: {
    figures: [
      { value: "138", label: "customer calls from the ads", evidence: "team-reported", note: "For this campaign only.", onAbout: true },
      { value: "₹14.11", label: "average cost per call", evidence: "team-reported", note: "Ad spend divided by calls.", onAbout: true },
      { value: "80,000+", label: "times the ads were shown", evidence: "team-reported", note: "Reach is context, not a result.", onAbout: false },
    ] satisfies (Figure & { onAbout: boolean })[],
  },
  /** One-line caveat for the homepage card; the full note stays on the case study. */
  attributionShort: "Reported by the business, not independently attributed to the ads.",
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
      alternative: "A list of discounts",
      body: "“Buy 2 Get 1 Free” takes up half the frame. No list of discounts — one reason to visit.",
    },
    {
      title: "Real shop, real stock",
      alternative: "Stock photography",
      body: "Filmed inside the showroom: the actual shirts on the counter, the actual sherwanis on the rail. No stock photography.",
    },
    {
      title: "Spoken like the town",
      body: "Hindi-English copy — “बेगूसराय वालों! Men’s Shopping का धमाकेदार ऑफर आ गया है!” — and the store address on screen.",
    },
    {
      title: "Calls as the result",
      alternative: "Ask for a form or a website visit",
      body: "A call bar on the creative and a “Call now” button. Campaigns are optimised for calls placed, so the measure matches what the shop wants: people asking.",
    },
  ] satisfies Decision[],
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
    ctaHref: "/contact?need=ai-systems",
  } satisfies ProjectSummary,
  /** e.g. "Live on the showroom number since …" — null until confirmed. */
  status: null as string | null,
  /** Verified capabilities only. */
  capabilities: [] as string[],
  pendingNote:
    "Built for the showroom. How it runs and any results stay private until the owner agrees to share them.",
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
    ctaHref: "/contact?need=ai-systems",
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

/** Filters on /work. */
export const workFilters = ["Websites", "eCommerce", "Automation & AI", "Performance Marketing"] as const;
export type WorkFilter = (typeof workFilters)[number];

export interface WorkCard {
  project: ProjectSummary;
  filters: WorkFilter[];
  /** One screen, or two tall creatives; text-led cards have none. */
  shots?: Shot[];
  /** The caveat or evidence line that must travel with this project. */
  note: string;
  /** Large figure for the reported result, with `note` as its attribution. */
  figure?: { value: string; sentence: string };
  link: string;
  external?: { label: string; href: string };
}

export const workCards: WorkCard[] = [
  {
    project: gharbeyond.summary,
    filters: ["Websites"],
    shots: [gharbeyond.walkthrough[1].shot],
    note: "Live at gharbeyond.com. We don’t publish traffic or booking numbers: none have been shared with us.",
    link: "Read the case study",
    external: { label: "Visit the live site", href: gharbeyond.liveUrl },
  },
  {
    project: pshStore.summary,
    filters: ["eCommerce", "Websites", "Performance Marketing"],
    shots: [pshStore.walkthrough[4].shot],
    note: `${pshStore.launchStatus}: no store sales yet. PSH’s own Meta ads: ${pshStore.ads.figures[0].value} calls placed across three ad sets, verified in Ads Manager.`,
    link: "Read the case study",
    external: { label: pshLinkText, href: pshStore.previewUrl },
  },
  {
    project: patnaFashion.summary,
    filters: ["Performance Marketing"],
    shots: patnaFashion.creatives,
    figure: { value: patnaFashion.outcome[0].value, sentence: patnaFashion.outcomeSentence },
    note: `Business-reported. ${patnaFashion.attributionNote} Verified in Ads Manager: 445 calls placed across the account’s 11 campaigns (${patnaFashion.account.period}).`,
    link: "Read the case study",
  },
  {
    project: callAgent.summary,
    filters: ["Automation & AI"],
    note: callAgent.pendingNote,
    link: "Where the calls come from",
  },
  {
    project: receptionist.summary,
    filters: ["Automation & AI"],
    note: "Not a client deployment. No results are claimed.",
    link: "Step through the call",
  },
];
