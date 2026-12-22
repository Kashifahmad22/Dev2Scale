import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { engagementModels } from "@/data/agency";
import { pillarStyles } from "@/lib/pillars";
import { cn } from "@/lib/utils";

/** The three unpriced engagement models. Investment is agreed in a written proposal. */
export function EngagementModels({ headingLevel: Heading = "h3", className }: { headingLevel?: "h3" | "h4"; className?: string }) {
  return (
    <ul className={cn("grid gap-3 lg:grid-cols-3 lg:gap-5", className)}>
      {engagementModels.map((m) => (
        <li key={m.id} className="relative flex flex-col overflow-hidden rounded-xl border border-line bg-card p-4 sm:p-5 xl:p-6">
          <span aria-hidden className={cn("absolute inset-x-0 top-0 h-[3px]", pillarStyles[m.pillar].dot)} />
          <Heading className="font-display text-xl font-semibold tracking-[-0.015em] text-ink max-sm:pr-8">{m.name}</Heading>
          <p className="mt-1 text-sm text-ink-muted max-sm:hidden">{m.suits}</p>
          <p className="mt-1 text-support text-ink-soft sm:mt-2">{m.summary}</p>
          <ul className="mt-3 space-y-1 text-sm text-ink max-lg:hidden">
            {m.points.map((p) => (
              <li key={p} className="flex gap-2.5">
                <span aria-hidden className="mt-2.5 h-px w-3 flex-none bg-ink/40" />
                {p}
              </li>
            ))}
          </ul>
          <Link
            href={m.cta.href}
            aria-label={`${m.cta.label}: ${m.name}`}
            className="group mt-auto inline-flex min-h-11 items-end gap-1.5 self-start max-sm:absolute max-sm:inset-0 max-sm:mt-0 max-sm:items-start max-sm:justify-end max-sm:p-5 sm:pt-4 text-support font-medium text-accent hover:text-accent-hover"
          >
            <span className="max-sm:sr-only">{m.cta.label}</span>
            <ArrowRight size={15} aria-hidden className="sm:mb-1 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
