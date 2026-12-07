import { Check } from "lucide-react";
import { processSteps } from "@/content/agency";
import { cn } from "@/lib/utils";

/**
 * Process-page illustration: what a client sees mid-project — the five
 * steps with their status, the current approval and the milestone that
 * unlocks next. Fictional project; decorative (the caller labels it).
 */

const STATUS = ["done", "done", "current", "next", "next"] as const;

export function ProjectTracker({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("overflow-hidden rounded-2xl border border-line bg-card shadow-soft", className)}>
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <p className="text-[0.8125rem] font-medium text-ink">Lakeside Dental · New website</p>
        <p className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-ink-muted">Project view</p>
      </div>
      <ol className="px-4 py-2">
        {processSteps.map((step, i) => {
          const status = STATUS[i];
          return (
            <li key={step.title} className={cn("flex gap-3.5 py-3", i > 0 && "border-t border-line")}>
              <span
                className={cn(
                  "mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full font-mono text-[0.625rem]",
                  status === "done" && "bg-accent text-white",
                  status === "current" && "bg-accent-soft text-accent ring-2 ring-accent",
                  status === "next" && "border border-line text-ink-muted",
                )}
              >
                {status === "done" ? <Check size={12} strokeWidth={3} /> : step.index}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-3">
                  <span className={cn("text-[0.8125rem] font-semibold", status === "next" ? "text-ink-muted" : "text-ink")}>{step.title}</span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[0.5625rem] font-semibold",
                      status === "done" && "bg-paper text-ink-soft",
                      status === "current" && "bg-accent text-white",
                      status === "next" && "text-ink-muted",
                    )}
                  >
                    {status === "done" ? "Done" : status === "current" ? "Awaiting your approval" : "Up next"}
                  </span>
                </span>
                {status === "current" ? (
                  <span className="mt-2 block rounded-lg border border-line bg-canvas p-2.5">
                    <span className="block text-[0.6875rem] font-medium text-ink">Homepage and booking flow designs</span>
                    <span className="mt-0.5 block text-[0.625rem] text-ink-muted">Approve to start development · next milestone payment 30%</span>
                    <span className="mt-2 flex gap-1.5">
                      <span className="rounded-md bg-ink px-2 py-1 text-[0.5625rem] font-medium text-white">Approve</span>
                      <span className="rounded-md border border-line px-2 py-1 text-[0.5625rem] font-medium text-ink">Request changes</span>
                    </span>
                  </span>
                ) : (
                  <span className="mt-0.5 block truncate text-[0.6875rem] text-ink-muted">{step.youGet}</span>
                )}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
