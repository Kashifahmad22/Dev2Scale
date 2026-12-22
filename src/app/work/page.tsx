import { PageHero } from "@/components/layout/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { WorkGrid } from "@/components/sections/work/WorkGrid";
import { ClientLogoStripSlot } from "@/components/story/ClientLogoStripSlot";
import { VerifiedQuoteSlot } from "@/components/story/VerifiedQuoteSlot";
import { TextLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryImages, workCards } from "@/data/work";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Work & Case Studies",
  description:
    "Dev2Scale’s real projects, shown with their evidence: the Ghar Beyond travel website, the PSH Sarees online store, Patna Fashion’s festive Meta campaign and AI call agent, and a clearly labelled AI receptionist prototype.",
  path: "/work",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
];

const standards = [
  { title: "Source next to every number", body: "Each figure says whether it’s verified in a platform, reported by the client, or an estimate." },
  { title: "Caveats in plain language", body: "If a number includes things we didn’t cause, we say so on the page." },
  { title: "Prototypes are labelled", body: "Demonstrations are never presented as client deployments, and never come with results." },
];

export default function WorkPage() {
  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        compact
        scene="gallery"
        sceneImages={galleryImages}
        breadcrumbs={crumbs}
        eyebrow="Work"
        title="Real businesses, real work."
        accent="Shown with its evidence."
        intro="A travel agency’s website, a saree store and the festive campaign we ran for its owner’s menswear showroom, the calls that campaign produced, and a prototype we’re open about being a prototype. Each one closes a different gap in the same customer journey."
      />

      <Section tone="paper" spacing="compact" id="projects">
        <WorkGrid cards={workCards} />
      </Section>

      <ClientLogoStripSlot />
      <VerifiedQuoteSlot />

      <Section tone="canvas" spacing="compact">
        <SectionHeading
          size="compact"
          eyebrow="How we present work"
          title="Our standard for"
          accent="every case study."
          description="Agency websites are full of numbers nobody can verify. We hold ourselves to three rules instead."
        />
        <ol className="grid gap-x-10 md:grid-cols-3">
          {standards.map((s, i) => (
            <li key={s.title} className="border-t border-ink/15 py-5">
              <p className="label text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="title-item mt-2 text-ink">{s.title}</h3>
              <p className="mt-1.5 text-support text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-ink-muted">
          Are you a past client happy to be featured? <TextLink href="/contact">Let us know</TextLink>
        </p>
      </Section>

      <FinalCTA />
    </main>
  );
}
