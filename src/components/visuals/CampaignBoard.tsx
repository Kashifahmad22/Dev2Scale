import { FRAME } from "@/components/ui/DeviceFrame";
import { ClothArt } from "@/components/visuals/StoreMock";
import { cn } from "@/lib/utils";

/**
 * Campaign board illustration for the Grow chapter and the performance
 * marketing page. Fictional store (Studio Arc); no metrics are shown —
 * the point is the loop: creative → page → enquiry → sale → decision.
 */

const FUNNEL = [
  { label: "Ad", note: "Who sees it" },
  { label: "Landing page", note: "Built to convert" },
  { label: "Enquiry", note: "Answered fast" },
  { label: "Sale", note: "Tracked to source" },
];

const DECISIONS = [
  { ad: "Reel · Linen throw, morning light", tag: "Scale", tone: "text-signal" },
  { ad: "Carousel · Festive gifting set", tag: "Keep", tone: "text-ink" },
  { ad: "Static · Discount banner", tag: "Stop", tone: "text-ember" },
];

/** `bare` drops the built-in label when the caller adds its own caption. */
export function CampaignBoard({ className, bare = false }: { className?: string; bare?: boolean }) {
  return (
    <div aria-hidden className={cn("theme-dark", FRAME, className)}>
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <p className="text-sm font-medium text-ink">Studio Arc · Festive campaign</p>
        <p className="text-xs text-ink-muted">Weekly review</p>
      </div>

      <div className="grid sm:grid-cols-[0.85fr_1.15fr]">
        {/* The ad, flush to the frame */}
        <div className="flex flex-col border-line max-sm:border-b sm:border-r">
          <p className="border-b border-line px-5 py-2.5 text-xs text-ink-muted">
            <span className="font-medium text-ink">studioarc</span> · Sponsored
          </p>
          <ClothArt className="min-h-[11rem] flex-1" />
          <p className="flex items-center justify-between gap-2 border-t border-line px-5 py-3 text-xs text-ink">
            Linen throw <span className="font-medium text-signal">Shop now</span>
          </p>
        </div>

        <div>
          <div className="px-5 py-4">
            <p className="text-xs text-ink-muted">The path we track</p>
            <ol className="mt-3 grid gap-2">
              {FUNNEL.map((f, i) => (
                <li key={f.label} className="flex items-center gap-3">
                  <span
                    className="h-6 flex-none bg-accent-bright"
                    style={{ width: `${8 - i * 1.6}rem`, opacity: 1 - i * 0.18 }}
                  />
                  <span className="min-w-0 text-xs">
                    <span className="block font-medium text-ink">{f.label}</span>
                    <span className="block text-ink-muted">{f.note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <ul className="divide-y divide-line border-t border-line px-5">
            {DECISIONS.map((d) => (
              <li key={d.ad} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                <span className="truncate text-ink-soft">{d.ad}</span>
                <span className={cn("flex-none font-semibold", d.tone)}>{d.tag}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {!bare ? <p className="border-t border-line px-5 py-2.5 text-xs text-ink-muted">Illustration · Studio Arc is a fictional store</p> : null}
    </div>
  );
}
