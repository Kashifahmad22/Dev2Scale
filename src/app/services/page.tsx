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
            <Button href="/contact" size="lg">
              {primaryCta.label}
            </Button>
            <Button href="/work" size="lg" variant="secondary">
              See our work
            </Button>
          </>
        }
      />
      <Section tone="canvas">
        <SectionHeading
          index="01"
          eyebrow="All services"
          title="Choose by the problem"
          accent="you need solved."
          description="Each service page covers the problem, what’s included, how we scope it and common questions."
        />
        <ServicesIndex headingLevel="h3" />
      </Section>
      <Pillars tone="paper" />
      <FinalCTA
        title="Not sure where to start?"
        accent="That’s what the first call is for."
        body="Tell us what’s not working. We’ll suggest the smallest change with the biggest effect — even if that’s just one service."
      />
    </main>
  );
}
