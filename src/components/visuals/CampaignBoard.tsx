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
  { ad: "Reel · Linen throw, morning light", tag: "Scale", tone: "bg-[#E6F4EA] text-[#1B6B34]" },
  { ad: "Carousel · Festive gifting set", tag: "Keep", tone: "bg-[#E7EFFD] text-[#0B5FE8]" },
  { ad: "Static · Discount banner", tag: "Stop", tone: "bg-[#FBE9E7] text-[#A3341F]" },
];

/** `bare` drops the built-in label when the caller adds its own caption. */
export function CampaignBoard({ className, bare = false }: { className?: string; bare?: boolean }) {
  return (
    <div aria-hidden className={cn("relative", className)}>
      <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-soft">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <p className="text-[0.75rem] font-medium text-ink">Studio Arc · Festive campaign</p>
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-ink-muted">Weekly review</p>
        </div>

        <div className="grid gap-0 sm:grid-cols-[0.9fr_1.1fr]">
          {/* Creative */}
          <div className="border-b border-line p-4 sm:border-b-0 sm:border-r">
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-muted">Creative in rotation</p>
            <div className="mt-3 overflow-hidden rounded-xl border border-line">
              <div className="flex items-center gap-2 px-3 py-2">
                <span className="h-5 w-5 rounded-full bg-[#C9A27A]" />
                <span className="text-[0.6875rem] font-medium text-ink">studioarc</span>
                <span className="text-[0.5625rem] text-ink-muted">Sponsored</span>
              </div>
              <div className="relative aspect-[16/9] bg-[#EFE6DA] sm:aspect-[4/3]">
                <div className="absolute inset-x-6 bottom-0 top-8 rounded-t-[2rem] bg-[#D9C3A5]" />
                <div className="absolute inset-x-10 bottom-0 h-1/3 rounded-t-xl bg-[#B98E63]" />
                <div className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[0.5625rem] font-medium text-ink">
                  Handwoven in Jaipur
                </div>
              </div>
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-[0.6875rem] text-ink">Linen throw · ₹2,450</span>
                <span className="rounded-md bg-ink px-2 py-1 text-[0.5625rem] font-medium text-white">Shop now</span>
              </div>
            </div>
          </div>

          {/* Funnel + decisions */}
          <div className="p-4">
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-muted">The path we track</p>
            <ol className="mt-3 grid gap-1.5">
              {FUNNEL.map((f, i) => (
                <li key={f.label} className="flex items-center gap-3">
                  <span
                    className="h-6 flex-none rounded-md bg-accent"
                    style={{ width: `${100 - i * 18}%`, maxWidth: `${9 - i * 1.6}rem`, opacity: 1 - i * 0.18 }}
                  />
                  <span className="min-w-0">
                    <span className="block text-[0.6875rem] font-medium text-ink">{f.label}</span>
                    <span className="block text-[0.5625rem] text-ink-muted">{f.note}</span>
                  </span>
                </li>
              ))}
            </ol>

            <p className="mt-5 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-muted">This week’s calls</p>
            <ul className="mt-2 divide-y divide-line">
              {DECISIONS.map((d) => (
                <li key={d.ad} className="flex items-center justify-between gap-3 py-2">
                  <span className="truncate text-[0.6875rem] text-ink">{d.ad}</span>
                  <span className={cn("flex-none rounded-full px-2 py-0.5 text-[0.5625rem] font-semibold", d.tone)}>{d.tag}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {!bare ? (
          <p className="border-t border-line px-4 py-2.5 font-mono text-[0.625rem] text-ink-muted">
            Illustration · Studio Arc is a fictional store
          </p>
        ) : null}
      </div>
    </div>
  );
}
