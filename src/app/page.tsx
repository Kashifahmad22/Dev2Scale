import { ArcDial } from "@/components/sections/home/ArcDial";
import { BeforeAfter } from "@/components/sections/home/BeforeAfter";
import { ContactFinale } from "@/components/sections/home/ContactFinale";
import { DemoTeaser } from "@/components/sections/home/DemoTeaser";
import { Hero } from "@/components/sections/home/Hero";
import { OneSystem } from "@/components/sections/home/OneSystem";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Dev2Scale — Websites, AI Automation & Ads in India",
  absoluteTitle: true,
  description:
    "Dev2Scale builds websites and stores, automates enquiries with AI and WhatsApp, and runs Meta Ads for D2C brands and growing SMEs in India.",
  path: "/",
});

/** Seven short sections on one dark theme; the two grounds alternate in globals.css. */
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
