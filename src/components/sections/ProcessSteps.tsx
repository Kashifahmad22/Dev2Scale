import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { processSteps } from "@/content/agency";
import { cn } from "@/lib/utils";

/**
 * Discover → Strategize → Build → Launch → Optimize.
 * "track": a horizontal rail with large numerals (summary views).
 * "timeline": a vertical, detailed sequence (the Process page).
 */
export function ProcessSteps({ layout = "track" }: { layout?: "track" | "timeline" }) {
  if (layout === "timeline") {
    return (
      <RevealGroup as="ol" className="relative">
        {processSteps.map((step, i) => (
          <RevealItem
            as="li"
            key={step.title}
            className="relative grid gap-4 border-t border-ink/15 py-10 sm:grid-cols-12 sm:gap-8 lg:py-12"
          >
            <p className="font-display text-[3.5rem] font-medium leading-none tracking-[-0.04em] text-accent sm:col-span-2 lg:text-[4.5rem]">
              {step.index}
            </p>
            <div className="sm:col-span-5">
              <h3 className="text-display-sm text-ink">{step.title}</h3>
              <p className="mt-3 text-lg font-medium leading-snug text-ink">{step.summary}</p>
            </div>
            <div className="sm:col-span-5">
              <p className="text-body text-ink-soft">{step.detail}</p>
              <p className="mt-5 border-l-2 border-accent pl-4 text-support text-ink">
                <span className="font-semibold">You get: </span>
                {step.youGet}
              </p>
            </div>
            {i === processSteps.length - 1 ? <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-ink/15" /> : null}
          </RevealItem>
        ))}
      </RevealGroup>
    );
  }

  return (
    // The one staggered entrance on the homepage: the order of the steps is the content.
    <RevealGroup enter as="ol" className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
      {processSteps.map((step, i) => (
        <RevealItem
          as="li"
          key={step.title}
          className="relative grid grid-cols-[3.5rem_1fr] border-t border-ink/15 pb-7 pt-6 sm:block sm:pb-8 sm:pt-7 lg:pb-0"
        >
          <span
            aria-hidden
            className={cn(
              "absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full border-2 border-accent",
              i === 0 ? "bg-accent" : "bg-canvas",
            )}
          />
          <p aria-hidden className="font-display text-[2rem] font-medium leading-none tracking-[-0.04em] text-ink-muted sm:text-[2.75rem]">{step.index}</p>
          <div>
            <h3 className="title-item text-ink sm:mt-4">{step.title}</h3>
            <p className="mt-2 text-support text-ink-soft">{step.summary}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:mt-4">
              <span className="font-medium text-ink">You get: </span>
              {step.youGet}
            </p>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
