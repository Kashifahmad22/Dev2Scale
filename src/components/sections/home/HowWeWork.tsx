import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/agency";
import { credibilityPoints } from "@/data/home";

/**
 * How we work, in three compact parts: the signature statement with its
 * footnotes (four things a visitor can check), the five-stage process as one
 * ribbon, and the unpriced engagement models.
 */
export function HowWeWork() {
  return (
    <Section tone="canvas" id="how-we-work" spacing="compact" aria-labelledby="statement-title">
      <Eyebrow>
        <span id="statement-title">Before you call us</span>
      </Eyebrow>
      <p className="mt-3 max-w-[52ch] font-display text-[clamp(1.4375rem,1.1rem+1.5vw,2.375rem)] font-medium leading-[1.14] tracking-[-0.03em] text-ink-muted">
        {credibilityPoints.map((point, i) => (
          <span key={point.title}>
            <Link
              href={point.href}
              className="text-ink decoration-accent decoration-2 underline-offset-[0.18em] transition-colors hover:text-accent hover:underline"
            >
              {point.phrase}
              <sup className="ml-0.5 font-mono text-[max(0.35em,0.75rem)] font-medium tracking-normal text-accent">{i + 1}</sup>
            </Link>{" "}
          </span>
        ))}
        No invented numbers, logos or reviews.
      </p>
      <ol className="mt-5 grid gap-x-8 gap-y-2 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-4">
        {credibilityPoints.map((point, i) => (
          <li key={point.title} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
            <span className="font-mono text-xs leading-6 text-accent">{i + 1}</span>
            {point.body}
          </li>
        ))}
      </ol>

      <div className="mt-7 lg:mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="title-item text-ink">How a project runs</h2>
          <TextLink href="/process">The full process</TextLink>
        </div>
        <ol className="mt-3 overflow-hidden rounded-xl border border-line bg-card max-sm:flex max-sm:flex-wrap max-sm:gap-x-4 max-sm:gap-y-2 max-sm:p-4 sm:grid sm:grid-cols-5">
          {processSteps.map((s, i) => (
            <li key={s.title} className="relative flex items-baseline gap-1.5 sm:block sm:border-l sm:border-line sm:px-4 sm:py-3 sm:first:border-l-0">
              <span className="font-mono text-xs text-accent">{s.index}</span>
              <span className="font-semibold text-ink sm:mt-1 sm:block">{s.title}</span>
              {i < processSteps.length - 1 ? (
                <span aria-hidden className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full border border-line bg-canvas text-ink-muted sm:grid">
                  <ArrowRight size={12} />
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-7 lg:mt-9">
        <h2 className="title-item text-ink">Three ways to work with us</h2>
        <EngagementModels className="mt-3" />
      </div>
    </Section>
  );
}
