import { EcosystemDiagram } from "@/components/visuals/EcosystemDiagram";
import { toolset } from "@/data/home";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ServicesIndex } from "@/components/sections/ServicesIndex";
import { Pillars } from "@/components/sections/home/Pillars";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { primaryCta } from "@/config/site";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services — Websites, eCommerce, Automation, AI & Marketing",
  description:
    "Dev2Scale services: business websites, eCommerce stores, business process and WhatsApp automation, AI receptionists, and performance marketing — connected as one growth system.",
  path: "/services",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
];

export default function ServicesPage() {
  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Services"
        title="Everything between a visitor and a customer,"
        accent="built and connected."
        intro="Five services across three capabilities, for D2C brands, growing SMEs and service firms. Use one on its own, or connect them so your website, operations and marketing work as a single system."
        actions={
          <>
            <Button href="/contact" size="lg" variant="ember">
              {primaryCta.label}
            </Button>
            <Button href="/work" size="lg" variant="outline-inverse">
              See our work
            </Button>
          </>
        }
        scene="hub"
        aside={<EcosystemDiagram />}
      />
      <Section tone="canvas" spacing="compact">
        <SectionHeading
          size="compact"
          index="01"
          eyebrow="All services"
          title="Choose by the problem"
          accent="you need solved."
          description="Each service page covers the problem, what’s included, how we scope it and common questions."
        />
        <ServicesIndex headingLevel="h3" />
      </Section>
      <Pillars tone="paper" />
      <Section tone="canvas" spacing="compact">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-baseline lg:gap-10">
          <h2 className="title-item flex-none text-ink">Tools we build with</h2>
          <p className="text-support text-ink-soft">
            {toolset.join(" · ")}
            <span className="mt-1 block text-sm text-ink-muted">
              Listed because we use them in client work, not as partnerships or endorsements.
            </span>
          </p>
        </div>
      </Section>
      <FinalCTA
        title="Not sure where to start?"
        accent="That’s what the first call is for."
        body="Tell us what’s not working. We’ll suggest the smallest change with the biggest effect — even if that’s just one service."
      />
    </main>
  );
}
