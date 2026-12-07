import type { ServiceSlug } from "@/content/services";
import { CallConsole } from "@/components/visuals/CallConsole";
import { CampaignBoard } from "@/components/visuals/CampaignBoard";
import { StoreMock } from "@/components/visuals/StoreMock";
import { WebsiteMock } from "@/components/visuals/WebsiteMock";
import { WorkflowCanvas } from "@/components/visuals/WorkflowCanvas";
import { cn } from "@/lib/utils";

/**
 * One product visual per service, shown in the service-page hero. Each shows
 * the *product of the work* — a site, a store and its orders, a running
 * workflow, a call, a campaign board — using fictional businesses. All are
 * labelled illustrations and contain no real data or results.
 */

const VISUALS: Record<ServiceSlug, { label: string; node: React.ReactNode }> = {
  websites: { label: "a business website with clear routes to book, WhatsApp or call", node: <WebsiteMock /> },
  ecommerce: { label: "a product page and an order moving from payment to shipping", node: <StoreMock /> },
  automation: { label: "a workflow that replies to, records and follows up a new enquiry", node: <WorkflowCanvas /> },
  "ai-systems": { label: "an AI receptionist answering a call and capturing the booking", node: <CallConsole /> },
  "performance-marketing": { label: "a campaign for a fictional store, tracked from ad to sale, with weekly scale, keep or stop calls", node: <CampaignBoard bare /> },
};

export function ServiceHeroVisual({ slug, dark = false }: { slug: ServiceSlug; dark?: boolean }) {
  const { label, node } = VISUALS[slug];
  return (
    <figure aria-label={`Illustration: ${label}`} className="w-full">
      {node}
      <figcaption className={cn("label mt-4", dark ? "text-white/55" : "text-ink-muted")}>Illustration · {label}</figcaption>
    </figure>
  );
}
