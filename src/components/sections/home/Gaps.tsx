import { ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { JourneyLine } from "@/components/visuals/JourneyLine";
import { journeyGaps } from "@/content/journey";

/**
 * Chapter 2 — Recognise. Deliberately still: the visitor reads, and recognises
 * their own business. A static map of the journey with all six gaps open, then
 * the six gaps as numbered editorial rows — the visitor's own words, where the
 * gap sits, what it costs. No scroll animation here: motion belongs to the next
 * chapter (Envision), where the gaps close.
 * Copy comes verbatim from `problems` (content/home.ts) via `journeyGaps`.
 */
export function Gaps() {
  return (
    <section
      id="gaps"
      aria-labelledby="gaps-title"
      className="relative z-10 -mt-6 rounded-t-[1.75rem] bg-canvas text-ink lg:-mt-10 lg:rounded-t-[3rem]"
    >
      <Container className="py-section">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow>Where customers slip away</Eyebrow>
            <h2 id="gaps-title" className="mt-5 text-display-md text-ink">
              Most growth problems aren’t marketing problems.{" "}
              <span className="text-ink-muted">They’re connection problems.</span>
            </h2>
          </div>
          <p className="max-w-md text-lead text-ink-soft lg:col-span-5">
            The website, the inbox, the spreadsheet and the ad account each work on their own. Customers are lost in the
            gaps between them. See if any of these sound familiar.
          </p>
        </div>

        {/* The map: one journey, six open gaps. Static — the same line closes in the next chapter. */}
        <figure className="mt-12 rounded-xl border border-line bg-card px-5 pb-1 pt-6 sm:px-8 lg:mt-16">
          <figcaption className="flex items-baseline justify-between gap-4 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-muted">
            <span>A customer’s journey</span>
            <span className="tabular-nums">
              <span className="text-danger">06</span> open gaps
            </span>
          </figcaption>
          <JourneyLine mode="connect" closed={0} tone="light" className="mt-5" />
        </figure>

        {/* The gaps, as the visitor would say them. */}
        <ol className="mt-12 lg:mt-16">
          {journeyGaps.map((g, i) => (
            <li
              key={g.problem.title}
              className="grid gap-x-10 gap-y-3 border-t border-line py-8 last:border-b sm:grid-cols-12 lg:py-10"
            >
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-danger sm:col-span-12 lg:col-span-2 lg:pt-2">
                Gap {String(i + 1).padStart(2, "0")}
                <span className="block text-ink-muted">
                  {g.from} <span className="whitespace-nowrap">→ {g.to}</span>
                </span>
              </p>
              <blockquote className="font-display text-[clamp(1.375rem,1.1rem+1.1vw,2rem)] font-medium leading-[1.2] tracking-[-0.02em] text-ink text-balance sm:col-span-7 lg:col-span-6">
                {g.problem.quote}
              </blockquote>
              <div className="sm:col-span-5 lg:col-span-4 lg:pt-1.5">
                <h3 className="title-item text-ink">{g.problem.title}</h3>
                <p className="mt-2 text-support text-ink-soft">{g.problem.cost}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-12 flex items-start gap-3 text-lead text-ink">
          <ArrowDown size={18} aria-hidden className="mt-[0.3em] flex-none text-signal" />
          <span>
            Every one of these gaps can be closed.{" "}
            <span className="text-ink-muted">Here’s the same journey, connected.</span>
          </span>
        </p>
      </Container>
    </section>
  );
}
