/**
 * Optional proof slots. Everything here is real material or empty; an empty
 * slot renders nothing on the site. Never add invented or stock entries.
 *
 * TODO (founder), when you have them:
 * - Loom walkthroughs: add an entry to `walkthroughs` with the ID from the
 *   share link (loom.com/share/<id>), then pass it to <VideoWalkthroughFrame />.
 * - Client quotes: add them to src/data/testimonials.ts (permission required).
 * - Client logos: add to `clientLogos`; the strip appears from four onwards.
 * - Before/after: add to `comparisons` with real screenshots or real steps.
 */
import type { Shot } from "@/data/work";

export interface Walkthrough {
  /** Loom share ID. */
  loomId: string;
  title: string;
  /** Poster under /public; without one, a blueprint frame is drawn. */
  poster?: string;
  /** What the recording covers, in order. `at` (seconds) shows a time tag. */
  chapters?: { label: string; at?: number }[];
}

export const walkthroughs = {
  aiSystems: {
    loomId: "0dc081748b674312b101950c26ad8b1a",
    title: "Lead qualification bot walkthrough",
  },
} satisfies Record<string, Walkthrough>;

export interface ClientLogo {
  name: string;
  /** Monochrome SVG under /public, supplied by the client for this use. */
  src: string;
  width: number;
  height: number;
  href?: string;
}

export const clientLogos: ClientLogo[] = [];

/** Real before/after pairs: two screenshots of the same page, or the steps of a real workflow. */
export type Comparison =
  | { kind: "screens"; title: string; before: Shot; after: Shot; note?: string }
  | { kind: "steps"; title: string; before: string[]; after: string[]; note?: string };

export const comparisons = {
  /** Ghar Beyond: from `gharbeyond.challenge` and the planner step in data/work.ts. */
  gharbeyondEnquiry: {
    kind: "steps",
    title: "How an enquiry starts",
    before: [
      "Traveller sends “send details”",
      "Agency asks where, when and how many",
      "Agency asks about the budget",
      "Only then can anyone quote",
    ],
    after: ["Traveller fills one planner", "WhatsApp opens with every answer typed out", "Agency replies with a plan"],
    note: "The left column is the pattern the site was designed to replace, not a measured baseline.",
  },
} satisfies Record<string, Comparison>;
