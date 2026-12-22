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
    <Section tone="paper" id="demos" spacing="compact">
      <SectionHeading
        eyebrow="See it working"
        title="Don’t take our word for it."
        accent="Click through it."
        description="A fictional clinic’s after-hours call, running in your browser."
        size="compact"
      />
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <ReceptionistDemo />
        </div>
        <div className="flex flex-col lg:col-span-4">
          <h3 className="title-item text-ink">Three more to try</h3>
          <ul className="mt-3 flex flex-1 flex-col gap-2.5 sm:gap-3">
            {others.map((d) => (
              <li key={d.id} className="flex-1">
                <Link
                  href={`/solutions?demo=${d.id}#demos`}
                  className="group flex h-full items-start justify-between gap-4 rounded-xl border border-line bg-card p-3.5 transition-colors duration-200 hover:border-accent sm:p-5"
                >
                  <span>
                    <span className="block text-sm max-sm:text-support max-sm:font-medium max-sm:text-ink sm:text-ink-muted">{d.tab}</span>
                    <span className="mt-1 font-display text-lg max-sm:sr-only sm:block font-semibold leading-snug tracking-[-0.015em] text-ink">{d.title}</span>
                  </span>
                  <ArrowUpRight size={18} aria-hidden className="mt-0.5 flex-none text-ink-muted transition-colors group-hover:text-accent" />
                </Link>
              </li>
            ))}
          </ul>
          <TextLink href="/solutions#demos" className="mt-4">
            Open the interactive lab
          </TextLink>
        </div>
      </div>
    </Section>
  );
}
