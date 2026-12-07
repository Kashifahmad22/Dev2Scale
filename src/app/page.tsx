import { Hero } from "@/components/sections/home/Hero";
import { Credibility } from "@/components/sections/home/Credibility";
import { Gaps } from "@/components/sections/home/Gaps";
import { StoryRail } from "@/components/motion/StoryRail";
import { Chapters } from "@/components/sections/home/Chapters";
import { ConversionMachine } from "@/components/sections/home/ConversionMachine";
import { InteractiveDemos } from "@/components/sections/demos/InteractiveDemos";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { PricingOverview } from "@/components/sections/PricingOverview";
import { FounderNote } from "@/components/sections/FounderNote";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ProofChapter } from "@/components/sections/home/ProofChapter";
import { ClientFeedback } from "@/components/sections/ClientFeedback";
import { Button, TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeFaqs } from "@/content/home";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: `${siteConfig.name} — Websites, Automation & Performance Marketing in India`,
  absoluteTitle: true,
  description:
    "Dev2Scale builds conversion-focused websites, automates enquiries and operations with AI and WhatsApp workflows, and runs Meta Ads that bring in customers. Build. Automate. Grow.",
  path: "/",
});

export default function HomePage() {
  return (
    <main id="main">
      <StoryRail />
      <Hero />
      <Gaps />
      <ConversionMachine />
      <Chapters />
      <ProofChapter />

      <Section tone="night" id="demos">
        <SectionHeading
          tone="dark"
          eyebrow="See it working"
          title="Don’t take our word for it."
          accent="Click through it."
          description="Four demonstrations of systems we build — an AI receptionist, WhatsApp qualification, automated follow-up and an enquiry-to-CRM flow. They use fictional businesses and run in your browser."
        />
        <InteractiveDemos />
      </Section>

      <Credibility />

      <Section tone="paper" id="process">
        <SectionHeading
          eyebrow="What happens after you get in touch"
          title="No surprises."
          accent="Every step agreed before it starts."
          description="We start by understanding the business, not by selling a package. Then a written proposal with scope, price and milestones — and you always know what you’re approving and paying for."
          action={<TextLink href="/process">The full process</TextLink>}
        />
        <ProcessSteps />
      </Section>

      <Section tone="canvas" id="pricing">
        <SectionHeading
          eyebrow="Pricing"
          title="What it costs —"
          accent="before you ask."
          description="One-time project fees for builds, a monthly fee for running campaigns, your ad budget kept separate, and automation quoted after a scoping call."
          action={
            <Button href="/pricing" variant="secondary">
              See full pricing
            </Button>
          }
        />
        <PricingOverview />
      </Section>

      <Section tone="paper" id="about">
        <SectionHeading
          eyebrow="About Dev2Scale"
          title="Technical enough to build it."
          accent="Commercial enough to know why."
          description="Dev2Scale brings development, automation and marketing under one roof, so the people building your website also understand the campaign pointing at it and the workflow behind it."
          action={<TextLink href="/about">More about us</TextLink>}
        />
        <FounderNote />
      </Section>

      <FAQSection items={homeFaqs} tone="canvas" />
      <ClientFeedback />
      <FinalCTA
        withForm
        withGaps
        title="Every business leaks somewhere."
        accent="Let’s find yours."
        body="A free, no-obligation conversation about your business — where customers come from, where they drop off, and what’s worth fixing first. You leave with a practical next step, whether or not you work with us."
      />
    </main>
  );
}
