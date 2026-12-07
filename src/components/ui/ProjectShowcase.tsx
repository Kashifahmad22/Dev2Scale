import { Info } from "lucide-react";
import { Button, TextLink } from "@/components/ui/Button";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { evidenceLabels, type CaseStudy } from "@/content/agency";
import { pillarStyles } from "@/lib/pillars";
import { cn } from "@/lib/utils";

/**
 * Poster-scale case study: client name and the headline figure set as
 * type, with the evidence level, its note and the caveats directly beside
 * the number (see .claude/skills/case-study-integrity). Works for any
 * CaseStudy in content/agency.ts — add a project there and render another.
 * No imagery is invented; a project shows pictures only once real,
 * permissioned assets exist.
 */
export function ProjectShowcase({
  study,
  number = 1,
  headingLevel = "h3",
  showCta = true,
  className,
}: {
  study: CaseStudy;
  number?: number;
  headingLevel?: "h2" | "h3";
  showCta?: boolean;
  className?: string;
}) {
  const Heading = headingLevel;
  const pillar = pillarStyles[study.pillar];
  const metric = study.metrics[0];

  return (
    <article className={cn("border-t border-ink", className)} aria-labelledby={`project-${study.id}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 py-4 font-mono text-[0.75rem] uppercase tracking-[0.14em] text-ink-muted">
        <span className="flex items-center gap-2.5">
          <span aria-hidden className={cn("h-2 w-2 rounded-[2px]", pillar.dot)} />
          Case study {String(number).padStart(2, "0")} · {study.service}
        </span>
        <span>{pillar.label}</span>
      </div>

      <div className="grid gap-10 border-t border-ink/15 pt-10 lg:grid-cols-12 lg:gap-10 lg:pt-14">
        <Reveal className="lg:col-span-7">
          <Heading id={`project-${study.id}`} className="font-display text-display-lg font-semibold text-ink">
            {study.client}
          </Heading>
          {metric ? (
            <div className="mt-8 lg:mt-12">
              <p className="font-display text-[clamp(5.5rem,3rem+12vw,13rem)] font-semibold leading-[0.85] tracking-[-0.055em] text-ink">
                <CountUp value={metric.value} />
              </p>
              <p className="mt-5 text-xl font-medium text-ink lg:text-2xl">{metric.label}</p>
              <p className="mt-4 inline-flex max-w-full items-start gap-2 rounded-full border border-ink/20 bg-card px-3.5 py-1.5 text-sm text-ink-soft">
                <Info size={15} aria-hidden className="mt-0.5 flex-none text-ink-muted" />
                <span>
                  <strong className="font-semibold text-ink">{evidenceLabels[metric.evidence]}</strong> · {metric.note}
                </span>
              </p>
            </div>
          ) : null}
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col lg:col-span-5 lg:pt-3">
          <p className="text-xl font-medium leading-snug text-ink">{study.title}</p>
          <p className="mt-4 text-body text-ink-soft">{study.summary}</p>

          <dl className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
            <div className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr]">
              <dt className="label text-ink-muted">What we did</dt>
              <dd>
                <ul className="space-y-1.5">
                  {study.whatWeDid.map((item) => (
                    <li key={item} className="text-support text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr]">
              <dt className="label text-warning">Read with care</dt>
              <dd className="space-y-2">
                {study.caveats.map((c) => (
                  <p key={c} className="text-support text-ink-soft">
                    {c}
                  </p>
                ))}
              </dd>
            </div>
          </dl>

          {showCta ? (
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="/contact?need=marketing">Plan a campaign like this</Button>
              <TextLink href={study.serviceHref}>About {study.service}</TextLink>
            </div>
          ) : null}
        </Reveal>
      </div>
    </article>
  );
}
