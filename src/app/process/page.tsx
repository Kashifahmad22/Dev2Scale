import { PageHero } from "@/components/layout/PageHero";
import { ProjectTracker } from "@/components/visuals/ProjectTracker";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { paymentTerms } from "@/content/agency";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Process — Discover, Strategize, Build, Launch, Optimize",
  description:
    "How a Dev2Scale project runs: a free discovery call, a written proposal with fixed scope, milestone-based build, a tested launch and ongoing optimisation.",
  path: "/process",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Process", href: "/process" },
];

const commitments = [
  { title: "Fixed scope before payment", body: "You see exactly what’s included, the price and the milestones in writing before paying anything." },
  { title: "Approval gates", body: `Payments follow progress — ${paymentTerms.website.join(", ").toLowerCase()}.` },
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
          <Button href="/contact" size="lg">
            Start with a free consultation
          </Button>
        }
        aside={
          <figure aria-label="Illustration: a project view showing completed steps and a design waiting for the client’s approval">
            <ProjectTracker />
            <figcaption className="label mt-4 text-ink-muted">Illustration · a project mid-build, fictional client</figcaption>
          </figure>
        }
      />
      <Section tone="canvas">
        <SectionHeading index="01" eyebrow="The process" title="Discover → Strategize → Build →" accent="Launch → Optimize." />
        <ProcessSteps layout="timeline" />
      </Section>
      <Section tone="paper">
        <SectionHeading index="02" eyebrow="What you can count on" title="Commitments that" accent="protect you." />
        <ol className="grid gap-x-10 sm:grid-cols-2">
          {commitments.map((c, i) => (
            <li key={c.title} className="border-t border-ink/15 py-6">
              <p className="label text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-xl font-semibold text-ink">{c.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{c.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <FinalCTA />
    </main>
  );
}
