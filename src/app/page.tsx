import { ArcDial } from "@/components/sections/home/ArcDial";
import { BeforeAfter } from "@/components/sections/home/BeforeAfter";
import { ContactFinale } from "@/components/sections/home/ContactFinale";
import { DemoTeaser } from "@/components/sections/home/DemoTeaser";
import { Hero } from "@/components/sections/home/Hero";
import { OneSystem } from "@/components/sections/home/OneSystem";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: `${siteConfig.name} — Websites, Automation & Performance Marketing in India`,
  absoluteTitle: true,
  description:
    "Dev2Scale builds conversion-focused websites, automates enquiries and operations with AI and WhatsApp workflows, and runs Meta Ads that bring in customers. Build. Automate. Grow.",
  path: "/",
});

/** Seven sections: dark (hero, before/after, system) → light (work) → dark (demo) → light (process) → dark (contact). */
export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <BeforeAfter />
      <OneSystem />
      <SelectedWork />
      <DemoTeaser />
      <ArcDial />
      <ContactFinale />
    </main>
  );
}
