import { PageHero } from "@/components/layout/PageHero";
import { EnquiryJourney } from "@/components/visuals/EnquiryJourney";
import { InteractiveDemos } from "@/components/sections/demos/InteractiveDemos";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Industries } from "@/components/sections/Industries";
import { Button, TextLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { problems } from "@/data/home";
import { pillarStyles } from "@/lib/pillars";
import { primaryCta } from "@/config/site";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Solutions — AI Receptionist, WhatsApp & Follow-up Automation Demos",
  description:
    "Try working demonstrations of systems Dev2Scale builds: an AI receptionist, WhatsApp lead qualification, automated follow-up and website-to-CRM workflows. See which fits your business.",
  path: "/solutions",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
];

const SOLUTION_LINKS: Record<string, { label: string; href: string }> = {
  build: { label: "Websites", href: "/services/websites" },
  automate: { label: "Automation", href: "/services/automation" },
  grow: { label: "Performance Marketing", href: "/services/performance-marketing" },
};

export default function SolutionsPage() {
  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        tone="night"
        wideAside
        aside={<EnquiryJourney />}
        breadcrumbs={crumbs}
        eyebrow="Solutions"
        title="Problems we solve,"
        accent="and how the fix works."
        intro="Start from the problem you recognise, then try a working demonstration of the system we’d build. Built for brands and teams whose enquiries are outgrowing their inbox. Every demo uses a fictional business and runs in your browser."
        actions={
          <>
            <Button href="#demos" size="lg" variant="inverse">
              Try the demos
            </Button>
            <Button href="/contact" size="lg" variant="outline-inverse">
              {primaryCta.label}
            </Button>
          </>
        }
      />

      <Section tone="paper" spacing="compact" id="gaps">
        <SectionHeading size="compact" index="01" eyebrow="Problem → solution" title="Find your problem." accent="See the fix." />
        <RevealGroup as="ul" className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p) => {
            const pillar = pillarStyles[p.fix];
            const link = SOLUTION_LINKS[p.fix];
            return (
              <RevealItem as="li" key={p.title} className="flex flex-col border-t border-ink/15 pb-7 pt-5">
                <p className="flex items-center gap-2.5 text-support font-semibold text-ink">
                  <span aria-hidden className={cn("h-1.5 w-1.5 flex-none rounded-[1px]", pillar.dot)} />
                  {p.title}
                </p>
                <p className="mt-4 text-xl font-medium leading-snug tracking-[-0.01em] text-ink">{p.quote}</p>
                <p className="mt-3 flex-1 text-support text-ink-soft">{p.cost}</p>
                <TextLink href={link.href} tone="ink" className="mt-5 text-support">
                  The fix: {link.label}
                </TextLink>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Section>

      <Section tone="night" spacing="compact" id="demos">
        <SectionHeading size="compact"
          index="02"
          tone="dark"
          eyebrow="Interactive lab"
          title="Click through the systems"
          accent="we build."
          description="Illustrative versions of real workflows, each with the architecture behind it: switch between Business View and System Architecture. They’re not connected to any client’s system — the point is to show the logic, so you can picture it in your business."
        />
        <InteractiveDemos lens />
      </Section>

      <Section tone="canvas" spacing="compact">
        <SectionHeading size="compact"
          index="03"
          eyebrow="Industries"
          title="Where these solutions"
          accent="fit best."
          description="The same building blocks, arranged differently for each kind of business."
        />
        <Industries />
      </Section>

      <FinalCTA
        title="Saw something that would help?"
        accent="Let’s map it to your business."
        body="Tell us which demo looked closest to what you need. We’ll explain how it would work with your tools, team and customers."
      />
    </main>
  );
}
