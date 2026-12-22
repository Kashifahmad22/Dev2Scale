import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ReceptionistDemo } from "@/components/sections/demos/ReceptionistDemo";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { demoMeta } from "@/data/demos";

/** One demo to play here; the other three open in the lab on /solutions. */
export function DemoTeaser() {
  const others = demoMeta.filter((d) => d.id !== "receptionist");
  return (
    <Section tone="night" id="demos" spacing="compact" className="theme-dark">
      <SectionHeading
        tone="dark"
        eyebrow="See it working"
        title="Don’t take our word for it."
        accent="Click through it."
        description={<span className="max-sm:hidden">A fictional clinic’s after-hours call, running in your browser.</span>}
        size="compact"
      />
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <ReceptionistDemo />
        </div>
        <div className="flex flex-col lg:col-span-4">
          <div className="flex flex-1 flex-col overflow-hidden rounded border border-line bg-card">
            <h3 className="border-b border-line px-4 py-3 text-sm font-semibold text-ink sm:px-5 sm:py-4 sm:text-lg">Three more to try</h3>
            <ul className="flex flex-1 flex-col divide-y divide-line">
              {others.map((d) => (
                <li key={d.id} className="flex-1">
                  <Link
                    href={`/solutions?demo=${d.id}#demos`}
                    className="group flex h-full items-start justify-between gap-4 px-4 py-3 transition-colors duration-200 hover:bg-white/[0.03] sm:p-5"
                  >
                    <span>
                      <span className="block text-support font-semibold text-ink">{d.tab}</span>
                      <span className="mt-0.5 block text-sm leading-snug text-ink-soft max-sm:hidden">{d.title}</span>
                    </span>
                    <ArrowUpRight size={18} aria-hidden className="mt-0.5 flex-none text-ink-muted transition-colors group-hover:text-ember-bright" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <TextLink href="/solutions#demos" className="mt-4 max-sm:hidden">
            Open the interactive lab
          </TextLink>
        </div>
      </div>
    </Section>
  );
}
