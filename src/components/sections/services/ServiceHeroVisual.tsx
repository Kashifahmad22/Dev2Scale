import type { ServiceSlug } from "@/data/services";
import { FilmPlayer } from "@/components/sections/demos/FilmPlayer";
import { CampaignBoard } from "@/components/visuals/CampaignBoard";
import { StoreMock } from "@/components/visuals/StoreMock";
import { WebsiteMock } from "@/components/visuals/WebsiteMock";
import { WorkflowCanvas } from "@/components/visuals/WorkflowCanvas";
import { films } from "@/data/voice-demo";
import { cn } from "@/lib/utils";

/**
 * One product visual per service, shown in the service-page hero. Each shows
 * the *product of the work* — a site, a store and its orders, a running
 * workflow, a campaign board — using fictional businesses, labelled as
 * illustrations. AI systems shows the recorded demo call instead.
 */

const VISUALS: Record<ServiceSlug, { label: string; node: React.ReactNode; /** Caption prefix. */ kind?: string }> = {
  websites: { label: "a business website with clear routes to book, WhatsApp or call", node: <WebsiteMock /> },
  ecommerce: { label: "a product page and an order moving from payment to shipping", node: <StoreMock /> },
  automation: { label: "a workflow that replies to, records and follows up a new enquiry", node: <WorkflowCanvas /> },
  "ai-systems": { kind: "Recorded demo call", label: "Hindi, English subtitles", node: <FilmPlayer film={films.reel} priority /> },
  "performance-marketing": { label: "a campaign for a fictional store, tracked from ad to sale, with weekly scale, keep or stop calls", node: <CampaignBoard bare /> },
};

export function ServiceHeroVisual({ slug }: { slug: ServiceSlug }) {
  const { label, node, kind = "Illustration" } = VISUALS[slug];
  return (
    <figure aria-label={`${kind}: ${label}`} className={cn("w-full", slug === "ai-systems" && "mx-auto max-w-[19rem]")}>
      {node}
      <figcaption className="label mt-4 text-ink-muted">
        {kind} · {label}
      </figcaption>
    </figure>
  );
}
