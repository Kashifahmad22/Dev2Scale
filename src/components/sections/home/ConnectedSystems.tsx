import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookedEnquiry } from "@/components/visuals/BookedEnquiry";
import { growthSteps } from "@/data/home";

/**
 * What we build, as five plain steps beside one example of the result. This is
 * the homepage's only journey: everything is visible, nothing plays or
 * advances. How it is wired lives on /solutions and the service pages.
 */
export function ConnectedSystems() {
  return (
    <Section tone="night" id="services" spacing="compact" aria-labelledby="systems-title">
      <SectionHeading
        id="systems-title"
        tone="dark"
        eyebrow="What we build"
        title="From first click to sale,"
        accent="without the gaps."
        size="compact"
      />
      <div className="grid gap-5 lg:grid-cols-12 lg:items-center lg:gap-14">
        <ol className="lg:col-span-7">
          {growthSteps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2rem_1fr] gap-x-3 border-t border-white/15 py-2 sm:py-2.5 sm:grid-cols-[2.5rem_1fr] lg:py-3.5">
              <span aria-hidden className="font-display text-xl font-semibold leading-7 text-signal-bright">
                {i + 1}
              </span>
              <div className="lg:flex lg:items-start lg:justify-between lg:gap-6">
                <div>
                  <h3 className="font-display text-xl font-semibold leading-7 tracking-[-0.015em] text-white">{s.title}</h3>
                  <p className="mt-0.5 max-w-[44ch] text-support text-white/75">{s.body}</p>
                </div>
                <Link
                  href={s.href}
                  className="hidden flex-none text-sm font-medium leading-7 text-white/70 underline decoration-white/30 underline-offset-4 hover:text-white lg:block"
                >
                  {s.service}
                </Link>
              </div>
            </li>
          ))}
        </ol>
        <div className="lg:col-span-5">
          <BookedEnquiry />
        </div>
      </div>
    </Section>
  );
}
