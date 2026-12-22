import { FinalCTA } from "@/components/sections/FinalCTA";
import { ConnectedSystems } from "@/components/sections/home/ConnectedSystems";
import { DemoTeaser } from "@/components/sections/home/DemoTeaser";
import { FounderSnapshot } from "@/components/sections/home/FounderSnapshot";
import { Gaps } from "@/components/sections/home/Gaps";
import { Hero } from "@/components/sections/home/Hero";
import { HowWeWork } from "@/components/sections/home/HowWeWork";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { siteConfig } from "@/config/site";
import { homeCta } from "@/data/home";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: `${siteConfig.name} — Websites, Automation & Performance Marketing in India`,
  absoluteTitle: true,
  description:
    "Dev2Scale builds conversion-focused websites, automates enquiries and operations with AI and WhatsApp workflows, and runs Meta Ads that bring in customers. Build. Automate. Grow.",
  path: "/",
});

/**
 * Seven sections in three colour arcs: night (hero) → light (gaps) → night
 * (systems) → light (work, demo, how we work) → paper into night (founder, CTA).
 */
export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Gaps />
      <ConnectedSystems />
      <SelectedWork />
      <DemoTeaser />
      <HowWeWork />
      <FounderSnapshot />
      <FinalCTA quickForm {...homeCta} />
    </main>
  );
}
