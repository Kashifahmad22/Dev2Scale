import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeGaps } from "@/data/home";

/**
 * Six leaks, each crossed out and answered on the same line. From `md` one
 * stroke strikes the leak and runs on, ember to blue, into its fix; phones
 * stack the pair and strike the leak only. The stroke draws as the row scrolls
 * in (`.strike` in globals.css); the words never wait for it.
 */
export function BeforeAfter() {
  return (
    <Section id="gaps" spacing="compact" aria-labelledby="gaps-title">
      <SectionHeading
        id="gaps-title"
        eyebrow="Before and after"
        title="Where customers slip away,"
        accent="and what changes."
        action={<TextLink href="/solutions">See how each fix works</TextLink>}
        size="compact"
      />
      <ul className="border-b border-line">
        {homeGaps.map((gap) => (
          <li
            key={gap.title}
            className="border-t border-line py-3.5 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:py-3.5"
          >
            <p className="relative isolate w-fit text-body text-ink-soft md:w-auto md:pr-6 lg:text-lg">
              <span className="sr-only">Before: </span>
              {gap.title}
              <span
                aria-hidden
                className="strike absolute -z-10 -left-1 -right-1 top-1/2 h-0.5 bg-brand-orange md:left-0 md:right-6 md:bg-gradient-to-r md:from-brand-orange md:from-40% md:to-brand-sky"
              />
            </p>
            <p className="mt-1 text-balance text-[1.375rem] font-semibold leading-tight tracking-[-0.025em] text-ink md:mt-0 lg:text-[1.6875rem]">
              <span className="sr-only">After: </span>
              {gap.after}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
