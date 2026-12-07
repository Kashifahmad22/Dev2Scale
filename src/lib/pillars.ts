import type { PillarId } from "@/content/agency";

/**
 * Pillar colour coding, from the logo. Build = electric blue, Automate = cyan,
 * Grow = ember orange (the logo's rising bars).
 * Used for small markers only — never large fills.
 */
export const pillarStyles: Record<
  PillarId,
  { label: string; dot: string; text: string; textOnDark: string; soft: string; border: string }
> = {
  build: {
    label: "Build",
    dot: "bg-accent",
    text: "text-accent",
    textOnDark: "text-accent-bright",
    soft: "bg-accent-soft",
    border: "border-accent",
  },
  automate: {
    label: "Automate",
    dot: "bg-signal",
    text: "text-signal",
    textOnDark: "text-signal-bright",
    soft: "bg-signal-soft",
    border: "border-signal",
  },
  grow: {
    label: "Grow",
    dot: "bg-ember-bright",
    text: "text-ember",
    textOnDark: "text-ember-bright",
    soft: "bg-ember-soft",
    border: "border-ember-bright",
  },
};
