import { Info } from "lucide-react";
import { Button, TextLink } from "@/components/ui/Button";
import { evidenceLabels, type CaseStudy } from "@/data/agency";
import { pillarStyles } from "@/lib/pillars";
import { cn } from "@/lib/utils";

/**
 * Editorial case-study block. Always shows the evidence level and caveats
 * next to any number (see .claude/skills/case-study-integrity).
 */
export function CaseStudyFeature({
  study,
  headingLevel = "h3",
  showCta = true,
  className,
}: {
  study: CaseStudy;
  headingLevel?: "h2" | "h3";
  showCta?: boolean;
  className?: string;
}) {
  const Heading = headingLevel;
  const pillar = pillarStyles[study.pillar];
  return (
    <article className={cn("grid overflow-hidden rounded border border-line bg-card lg:grid-cols-12", className)}>
      {/* Result panel */}
      <div className="flex flex-col justify-between gap-10 border-line p-7 max-lg:border-b sm:p-10 lg:col-span-5 lg:border-r">
        <div className="relative">
          <p className="label flex items-center gap-2 text-ink-muted">
            <span className={cn("h-2 w-2 rounded-[2px]", pillar.dot)} />
            {study.service}
          </p>
          <p className="mt-4 font-display text-[2rem] font-medium leading-tight tracking-[-0.025em] text-ink">
            {study.client}
          </p>
        </div>
        {study.metrics.map((metric) => (
          <div key={metric.label} className="relative">
            <p className="font-display text-[clamp(3.5rem,8vw,5.5rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
              {metric.value}
            </p>
            <p className="mt-3 text-lg text-ink-soft">{metric.label}</p>
            <p className="mt-4 flex items-start gap-2 text-sm text-ink-muted">
              <Info size={14} aria-hidden className="mt-0.5 flex-none" />
              {evidenceLabels[metric.evidence]} · {metric.note}
            </p>
          </div>
        ))}
      </div>

      {/* Story */}
      <div className="flex flex-col p-7 sm:p-10 lg:col-span-7">
        <Heading className="text-display-sm text-ink">{study.title}</Heading>
        <p className="mt-4 text-lead text-ink-soft">{study.summary}</p>

        <p className="label mt-8 text-ink-muted">What we did</p>
        <ul className="mt-3 space-y-2">
          {study.whatWeDid.map((item) => (
            <li key={item} className="flex gap-3 text-support text-ink-soft">
              <span aria-hidden className="mt-2.5 h-px w-4 flex-none bg-ink/40" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-8 border-t border-line pt-5">
          <p className="label text-warning">How to read this result</p>
          {study.caveats.map((c) => (
            <p key={c} className="mt-2 text-sm leading-relaxed text-ink-soft">
              {c}
            </p>
          ))}
        </div>

        {showCta ? (
          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
            <Button href="/contact" size="md">
              Plan a campaign like this
            </Button>
            <TextLink href={study.serviceHref} tone="ink">
              About {study.service}
            </TextLink>
          </div>
        ) : null}
      </div>
    </article>
  );
}
