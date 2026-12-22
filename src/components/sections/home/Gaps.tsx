import { ArrowRight } from "lucide-react";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeGaps } from "@/data/home";
import { pillarStyles } from "@/lib/pillars";
import { cn } from "@/lib/utils";

/** Six common problems and what we build for each, all visible at once. */
export function Gaps() {
  return (
    <Section tone="canvas" id="gaps" spacing="compact" aria-labelledby="gaps-title">
      <SectionHeading
        id="gaps-title"
        eyebrow="Where customers slip away"
        title="Six common gaps,"
        accent="and how we close them."
        size="compact"
      />
      <ul className="grid gap-2 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:gap-5">
        {homeGaps.map((g) => (
          <li key={g.title} className="flex flex-col rounded-xl border border-line bg-card px-4 py-2.5 sm:p-5 lg:p-6">
            <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.015em] text-ink lg:text-xl">{g.title}</h3>
            <p className="mt-0.5 text-support text-ink-soft lg:mt-1.5">{g.problem}</p>
            <p className="mt-1 flex gap-2 text-support font-medium text-ink sm:mt-auto sm:pt-3 lg:pt-4">
              <ArrowRight size={16} aria-hidden className={cn("mt-1 flex-none", pillarStyles[g.pillar].text)} />
              <span>
                <span className="sr-only">What we build: </span>
                {g.fix}
              </span>
            </p>
          </li>
        ))}
      </ul>
      <TextLink href="/solutions" className="mt-2 lg:mt-5">
        See how each fix works
      </TextLink>
    </Section>
  );
}
