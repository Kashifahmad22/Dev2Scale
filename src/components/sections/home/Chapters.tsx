import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ArtefactSwitcher } from "@/components/sections/home/ArtefactSwitcher";
import { CallConsole } from "@/components/visuals/CallConsole";
import { CampaignBoard } from "@/components/visuals/CampaignBoard";
import { StoreMock } from "@/components/visuals/StoreMock";
import { WebsiteMock } from "@/components/visuals/WebsiteMock";
import { WorkflowCanvas } from "@/components/visuals/WorkflowCanvas";
import { artefacts, type Artefact } from "@/content/home";
import { services } from "@/content/services";

/**
 * Chapter 4 — expertise. After the connected journey, the individual parts:
 * five things we make, each shown as a realistic artefact with the decisions
 * behind it. One chapter, so no single capability leads the page.
 */
const VISUALS: Record<Artefact["id"], React.ReactNode> = {
  website: <WebsiteMock />,
  store: <StoreMock />,
  workflow: <WorkflowCanvas />,
  receptionist: <CallConsole />,
  campaign: <CampaignBoard />,
};

export function Chapters() {
  const panels = artefacts.map((artefact) => ({
    artefact,
    serviceName: services.find((s) => s.slug === artefact.slug)?.name ?? artefact.tab,
    visual: VISUALS[artefact.id],
  }));

  return (
    <section id="services" aria-labelledby="craft-title" className="relative scroll-mt-20 bg-canvas py-section text-ink">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow>How we build it</Eyebrow>
            <h2 id="craft-title" className="mt-5 text-display-md text-ink">
              We think in journeys. <span className="text-ink-muted">We build in details.</span>
            </h2>
          </div>
          <p className="max-w-md text-lead text-ink-soft lg:col-span-5">
            Each part of the journey is something we design, build and run. Pick one to see the decisions behind it.
          </p>
        </div>
        <div className="mt-12">
          <ArtefactSwitcher panels={panels} />
        </div>
      </Container>
    </section>
  );
}
