/**
 * The five stations of the connected journey (homepage "Connected systems")
 * and the gaps each one closes. Also read by the gap explorer, so the fix
 * shown for a gap is always the station that closes it.
 */
export type StageId = "attract" | "convert" | "respond" | "qualify" | "close";

export interface Station {
  id: StageId;
  verb: string;
  /** Gaps (0–5, see data/journey.ts) this station closes. */
  closes: number[];
  /** What it takes: capabilities, not one service line. */
  craft: string;
  title: string;
  body: string;
  href: string;
  service: string;
}

export const stations: Station[] = [
  {
    id: "attract",
    verb: "Attract",
    closes: [0],
    craft: "Campaigns · audiences · tracking",
    title: "The right people find you.",
    body: "Meta and Google campaigns aimed at buyers, not browsers.",
    href: "/services/performance-marketing",
    service: "Performance Marketing",
  },
  {
    id: "convert",
    verb: "Convert",
    closes: [1],
    craft: "Website · UX · speed",
    title: "Visitors become enquiries.",
    body: "Fast pages with one clear action — book, call or WhatsApp.",
    href: "/services/websites",
    service: "Websites",
  },
  {
    id: "respond",
    verb: "Respond",
    closes: [2],
    craft: "WhatsApp · AI replies · booking",
    title: "Every enquiry gets an instant reply.",
    body: "WhatsApp and AI replies that answer, offer slots and book — day or night.",
    href: "/services/ai-systems",
    service: "AI Systems",
  },
  {
    id: "qualify",
    verb: "Qualify",
    closes: [3, 4],
    craft: "CRM · integrations · workflows",
    title: "Hot leads reach your team first.",
    body: "Each lead is tagged and logged in your CRM, and follow-ups run on their own.",
    href: "/services/automation",
    service: "Automation",
  },
  {
    id: "close",
    verb: "Close",
    closes: [5],
    craft: "Follow-ups · attribution · reporting",
    title: "Sales feed the next campaign.",
    body: "We track which ad brought each sale — then scale what works and stop what doesn’t.",
    href: "/services/performance-marketing",
    service: "Performance Marketing",
  },
];

export const stationForGap = (gap: number): Station => {
  const station = stations.find((s) => s.closes.includes(gap));
  if (!station) throw new Error(`stations: nothing closes gap ${gap}`);
  return station;
};
