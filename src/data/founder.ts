/**
 * Founder identity: the single source for the portrait card on the homepage
 * and /about (components/story/FounderPortraitCard).
 *
 * TODO (founder): fill in the empty fields. Until you do, the card shows a
 * monogram in a blueprint frame and the copy below, and hides anything empty.
 *   1. Portrait: save a 4:5 photo (at least 960 × 1200) as public/images/founder.jpg
 *      and set `portrait` to "/images/founder.jpg".
 *   2. `name`: your name as you want it shown.
 *   3. `story`: 2–3 short lines in your own words (each string is a paragraph).
 *   4. `links`: full https:// URLs. Leave a field empty to hide it.
 * Never fill a field with invented or stock material (CLAUDE.md).
 */
export interface FounderProfile {
  name: string;
  role: string;
  /** Path under /public, or "" for the monogram frame. */
  portrait: string;
  /** Shown in the frame until a portrait is set; initials are used once `name` is filled. */
  monogram: string;
  /** One line under the name. */
  statement: string;
  /** Founder's own story. Renders only when filled. */
  story: string[];
  /** Why Dev2Scale unifies web, automation and marketing. */
  whyUnified: { title: string; body: string[] };
  links: { linkedin: string; github: string; x: string };
}

export const founder: FounderProfile = {
  name: "",
  role: "Founder, Dev2Scale",
  portrait: "",
  monogram: "D2S",
  statement: "The person who understands your business is the person building for it.",
  story: [],
  whyUnified: {
    title: "Why Dev2Scale unifies web, automation and marketing",
    body: [
      "The website, the inbox and the ad account are usually built by different people who never talk to each other. The business loses customers in between.",
      "So we plan them as one journey: the campaign, the page it lands on, and the reply that follows.",
    ],
  },
  links: { linkedin: "", github: "", x: "" },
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
