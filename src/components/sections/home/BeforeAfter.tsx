import { ArrowRight, Check, X } from "lucide-react";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeGaps } from "@/data/home";

const ROW = "flex min-h-[3.25rem] items-center gap-3 border-t border-line-dark px-4 py-2.5 sm:px-6 md:h-[4.25rem]";

/**
 * Six leaks and what replaces each, all visible at once. Two lists, so phones
 * and screen readers get "before" then "after"; equal row heights line the
 * pairs up on desktop, where a pulse crosses each bridge.
 */
export function BeforeAfter() {
  return (
    <Section tone="night" scene="scatter" id="gaps" spacing="compact" aria-labelledby="gaps-title">
      <SectionHeading
        id="gaps-title"
        tone="dark"
        eyebrow="Before and after"
        title="Where customers slip away,"
        accent="and what changes."
        action={<TextLink href="/solutions" tone="light">See how each fix works</TextLink>}
        size="compact"
      />
      <div className="grid gap-4 md:grid-cols-[1fr_5rem_1fr] md:gap-0">
        <div className="border border-brand-orange/35 bg-night-soft">
          <h3 className="label flex h-14 items-center gap-3 px-4 font-mono text-[#FF8A5C] sm:px-6">
            <span aria-hidden className="h-2 w-2 bg-brand-orange" />
            Before · leaking customers
          </h3>
          <ul>
            {homeGaps.map((g) => (
              <li key={g.title} className={ROW}>
                <X size={17} aria-hidden className="flex-none text-brand-orange" />
                <span className="text-body font-medium leading-snug text-white/80">{g.title}</span>
              </li>
            ))}
          </ul>
        </div>

        <div aria-hidden className="hidden pt-14 md:block">
          {homeGaps.map((g, i) => (
            <div key={g.title} className="relative flex h-[4.25rem] items-center overflow-hidden">
              <span className="h-px w-full bg-gradient-to-r from-brand-orange to-brand-sky opacity-60" />
              <span
                style={{ animationDelay: `${i * 0.35}s` }}
                className="absolute left-0 h-[3px] w-5 bg-gradient-to-r from-brand-orange to-brand-sky motion-safe:animate-bridge-run motion-reduce:hidden"
              />
              <span className="absolute left-1/2 grid h-6 w-6 -translate-x-1/2 place-items-center border border-line-dark bg-night text-white/80">
                <ArrowRight size={13} />
              </span>
            </div>
          ))}
        </div>

        <div className="border border-brand-sky/40 bg-[#081634]">
          <h3 className="label flex h-14 items-center gap-3 px-4 font-mono text-signal-bright sm:px-6">
            <span aria-hidden className="h-2 w-2 bg-brand-sky" />
            After · one connected system
          </h3>
          <ul>
            {homeGaps.map((g) => (
              <li key={g.after} className={ROW}>
                <Check size={17} strokeWidth={2.5} aria-hidden className="flex-none text-brand-sky" />
                <span className="text-body font-semibold leading-snug text-white">{g.after}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
