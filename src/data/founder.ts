/**
 * Founder identity: the single source for the portrait card on the homepage
 * and /about (components/story/FounderPortraitCard).
 *
 * Name, portrait and story come from the founder's content brief (23 Dec 2026).
 * The brief's "₹2 lakh in two days" is worded as in data/work.ts, because no
 * record on file supports the two-day window. `links` need full https://
 * URLs; an empty field is hidden.
 * Never fill a field with invented or stock material (CLAUDE.md).
 */
export interface FounderProfile {
  name: string;
  role: string;
  /** Path under /public, or "" for the monogram frame. */
  portrait: string;
  /** Square head crop for small round avatars. */
  avatar: string;
  /** Shown in the frame until a portrait is set; initials are used once `name` is filled. */
  monogram: string;
  /** One line under the name. */
  statement: string;
  /** Founder's own story. Renders only when filled. */
  story: string[];
  /** What the founder stands for, in one quote after the story. */
  belief: string;
  expertise: { title: string; body: string }[];
  /** Why Dev2Scale unifies web, automation and marketing. */
  whyUnified: { title: string; body: string[] };
  links: { linkedin: string; github: string; x: string };
}

export const founder: FounderProfile = {
  name: "Kashif Ahmad",
  role: "Founder, Dev2Scale",
  portrait: "/images/founder-v2.webp",
  avatar: "/images/founder-face-v2.webp",
  monogram: "D2S",
  statement: "“I help businesses identify what’s holding them back and build the systems that move them forward.”",
  story: [
    "I’m Kashif, the founder of Dev2Scale. I work at the intersection of AI, automation, technology and business growth, helping businesses find operational gaps, remove repetitive work, generate better leads and build systems that support long-term growth.",
    "My approach goes beyond giving recommendations. I believe in understanding how a business actually operates, identifying what’s holding it back, and building practical solutions with results you can measure.",
    "My vision is simple: help businesses spend less time managing repetitive processes and more time focusing on growth.",
  ],
  belief: "I don’t believe in selling technology just because it’s trending. I believe in using the right technology to solve the right business problem.",
  expertise: [
    { title: "AI & automation", body: "Intelligent business workflows and practical automation." },
    { title: "Business growth", body: "Lead generation, performance marketing and conversion-focused execution." },
    { title: "Technology", body: "Digital products, websites and business systems." },
  ],
  whyUnified: {
    title: "Why Dev2Scale unifies web, automation and marketing",
    body: [
      "The website, the inbox and the ad account are usually built by different people who never talk to each other. The business loses customers in between.",
      "So we plan them as one journey: the campaign, the page it lands on, and the reply that follows.",
    ],
  },
  links: { linkedin: "https://www.linkedin.com/in/kashif-ahmad-1404b8145/", github: "", x: "" },
};

/** Initials once a name exists, otherwise the brand monogram. */
export const founderMonogram = founder.name
  ? founder.name
      .split(/\s+/)
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase()
  : founder.monogram;

export const principles = [
  {
    title: "You talk to the people doing the work",
    body: "The person who scopes your project stays involved in building it. No account-manager layer in between.",
  },
  {
    title: "Business problem first, tools second",
    body: "We start with where customers and time are being lost, then choose the website, workflow or campaign that fixes it.",
  },
  {
    title: "Honest about what we know",
    body: "Scope and investment in writing, results shown with their source, demos labelled as demos, and a straight answer when something isn’t a fit.",
  },
  {
    title: "You own what we build",
    body: "Domains, ad accounts, code and automation tools are set up in your name, so you’re never locked in.",
  },
];
