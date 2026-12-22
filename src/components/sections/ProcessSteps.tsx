import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { processSteps } from "@/data/agency";

/** Discover → Map & Design → Build → Launch & Handover → Optimize, in detail (/process). */
export function ProcessSteps() {
  return (
    <RevealGroup as="ol" className="relative">
      {processSteps.map((step, i) => (
        <RevealItem
          as="li"
          key={step.title}
          className="relative grid gap-4 border-t border-ink/15 py-6 sm:grid-cols-12 sm:gap-8 lg:py-7"
        >
          <p className="font-display text-[2.5rem] font-medium leading-none tracking-[-0.04em] text-accent sm:col-span-2 lg:text-[3rem]">
            {step.index}
          </p>
          <div className="sm:col-span-5">
            <h3 className="text-display-sm text-ink">{step.title}</h3>
            <p className="mt-1.5 text-lg font-medium leading-snug text-ink">{step.summary}</p>
          </div>
          <div className="sm:col-span-5">
            <p className="text-support text-ink-soft">{step.detail}</p>
            <p className="mt-3 border-l-2 border-accent pl-4 text-support text-ink">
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
