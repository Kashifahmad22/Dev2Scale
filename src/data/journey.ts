/**
 * The customer journey — the visual thread of the homepage story.
 * Seven touchpoints; between each pair sits a gap where customers are lost.
 * Gap copy comes verbatim from `problems` in data/home.ts.
 * See DEV2SCALE_STORYBOARD.md.
 */

import { problems, type Problem } from "@/data/home";

export const touchpoints = ["Discover", "Visit", "Enquire", "Reply", "Record", "Follow up", "Customer"] as const;

export type Touchpoint = (typeof touchpoints)[number];

export interface JourneyGap {
  /** Index of the touchpoint the gap follows (0–5). */
  after: number;
  from: Touchpoint;
  to: Touchpoint;
  problem: Problem;
}

/** Problem titles in journey order — each sits between touchpoint i and i + 1. */
const ORDER = [
  "Marketing you can’t measure",
  "An outdated website",
  "Missed enquiries",
  "Manual, repetitive work",
  "Disconnected tools",
  "Poor lead follow-up",
];

export const journeyGaps: JourneyGap[] = ORDER.map((title, i) => {
  const problem = problems.find((p) => p.title === title);
  if (!problem) throw new Error(`journey: unknown problem "${title}"`);
  return { after: i, from: touchpoints[i], to: touchpoints[i + 1], problem };
});

/**
 * Horizontal position (0–100) of a touchpoint and of the gap after it. Each
 * touchpoint sits at the centre of one of seven equal columns, so its label
 * can use the same column and never run into its neighbour.
 */
export const touchpointX = (i: number) => ((i + 0.5) / touchpoints.length) * 100;
export const gapX = (after: number) => ((after + 1) / touchpoints.length) * 100;
