import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/agency";
import { credibilityPoints } from "@/data/home";

/** How we work: four things to count on, five steps, three ways to start. */
export function HowWeWork() {
  return (
    <Section tone="canvas" id="how-we-work" spacing="compact" aria-labelledby="how-title">
      <SectionHeading
        id="how-title"
        eyebrow="Before you call us"
        title="What you can count on."
        size="compact"
      />

      <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
        {credibilityPoints.map((point) => (
          <li key={point.title} className="flex gap-2.5">
            <Check size={18} strokeWidth={2.5} aria-hidden className="mt-1 flex-none text-success" />
            <div>
              <h3 className="font-semibold text-ink">
                <Link href={point.href} className="underline-offset-4 hover:text-accent hover:underline">
                  {point.title}
                </Link>
              </h3>
              <p className="text-sm leading-relaxed text-ink-soft">{point.body}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-5 border-t border-line pt-4 lg:mt-8 lg:pt-7">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h3 className="title-item text-ink">How a project runs</h3>
          <TextLink href="/process">The full process</TextLink>
        </div>
        <ol className="mt-1 sm:mt-3 sm:grid sm:grid-cols-5 sm:gap-x-3">
          {processSteps.map((s, i) => (
            <li
              key={s.title}
              className="flex gap-2 py-1 sm:relative sm:block sm:rounded-lg sm:border sm:border-line sm:bg-card sm:px-3 sm:py-3 lg:px-4"
            >
              <span aria-hidden className="w-4 flex-none font-display font-semibold text-accent">{i + 1}</span>
              <span className="max-sm:flex max-sm:flex-1 max-sm:items-baseline sm:mt-0.5 sm:block">
                <span className="font-semibold text-ink max-sm:w-[5.75rem] max-sm:flex-none">{s.title}</span>
                <span className="block text-sm leading-snug text-ink-soft sm:mt-0.5 sm:max-lg:hidden">{s.short}</span>
              </span>
              {i < processSteps.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute -right-[1.125rem] top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-canvas text-ink-muted sm:grid"
                >
                  <ArrowRight size={14} />
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-5 border-t border-line pt-4 lg:mt-8 lg:pt-7">
        <h3 className="title-item text-ink">Three ways to work with us</h3>
        <EngagementModels headingLevel="h4" className="mt-3" />
      </div>
    </Section>
  );
}
