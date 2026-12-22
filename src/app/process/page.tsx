import { EngagementModels } from "@/components/sections/EngagementModels";
import { FAQSection } from "@/components/sections/FAQSection";
import { OwnershipTable } from "@/components/sections/OwnershipTable";
import { processFaqs } from "@/data/home";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectTracker } from "@/components/visuals/ProjectTracker";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { primaryCta } from "@/config/site";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Process — Discover, Design, Build, Launch, Optimize",
  description:
    "How a Dev2Scale project runs: a free discovery call, a written proposal with fixed scope, milestone-based build, a tested launch and ongoing optimisation.",
  path: "/process",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Process", href: "/process" },
];

const commitments = [
  { title: "Fixed scope before payment", body: "You see exactly what’s included, the investment and the milestones in writing before paying anything." },
  { title: "Approval gates", body: "Payments follow fixed milestones. You approve each stage before the next one begins." },
  { title: "Your accounts, your data", body: "Domains, hosting, ad accounts and automation tools are set up in your name with access you control." },
  { title: "A proper hand-over", body: "A walkthrough of what was built, admin access, and support after launch." },
];

export default function ProcessPage() {
  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Process"
        title="Five steps from first call"
        accent="to a working system."
        intro="The same process for a website, an automation or a campaign. It’s designed so you always know what’s happening, what you’re approving and what you’re paying for."
        actions={
          <Button href="/contact" size="lg" variant="ember">
            {primaryCta.label}
          </Button>
        }
        scene="steps"
        aside={
          <figure aria-label="Illustration: a project view showing completed steps and a design waiting for the client’s approval">
            <ProjectTracker />
            <figcaption className="label mt-4 text-white/70">Illustration · a project mid-build, fictional client</figcaption>
          </figure>
        }
      />
      <Section tone="canvas" spacing="compact">
        <SectionHeading size="compact" index="01" eyebrow="The process" title="Discover → Design → Build →" accent="Launch → Optimize." />
        <ProcessSteps />
      </Section>
      <Section tone="paper" spacing="compact">
        <SectionHeading size="compact" index="02" eyebrow="What you can count on" title="Commitments that" accent="protect you." />
        <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c, i) => (
            <li key={c.title} className="border-t border-ink/15 py-4">
              <p className="label text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-xl font-semibold text-ink">{c.title}</h3>
              <p className="mt-1.5 text-support text-ink-soft">{c.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="canvas" spacing="compact" id="ownership">
        <SectionHeading
          size="compact"
          index="03"
          eyebrow="Ownership & hand-over"
          title="What you own,"
          accent="and what we hand over."
          description="Every item that applies to your project is ticked off with you before we call it finished."
        />
        <OwnershipTable />
      </Section>
      <Section tone="paper" spacing="compact" id="engagement">
        <SectionHeading size="compact" index="04" eyebrow="How we engage" title="Three ways to work with us." accent="Scope and investment in writing." />
        <EngagementModels />
      </Section>
      <FAQSection items={processFaqs} index="05" title="Questions about working together." tone="canvas" />
      <FinalCTA />
    </main>
  );
}
