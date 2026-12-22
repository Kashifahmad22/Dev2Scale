import { ArrowRight, Check } from "lucide-react";
import { TextLink } from "@/components/ui/Button";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section, type SectionTone } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pillars } from "@/data/agency";
import { pillarStyles } from "@/lib/pillars";
import { cn } from "@/lib/utils";

const BAR = { build: "bg-accent", automate: "bg-signal", grow: "bg-ember-bright" } as const;

/**
 * BUILD → AUTOMATE → GROW as one connected triptych: three columns joined
 * by arrows, each with the verb, what it means and what changes. Service
 * links sit at the foot of each column; the full service list follows in
 * its own section.
 */
export function PillarsTriptych({ className, surface = "canvas" }: { className?: string; surface?: "canvas" | "paper" }) {
  return (
    <RevealGroup as="ol" className={cn("grid border-y border-ink/15 lg:grid-cols-3", className)}>
      {pillars.map((pillar, i) => {
        const style = pillarStyles[pillar.id];
        const [lead, ...rest] = pillar.verb.split(" ");
        return (
          <RevealItem
            as="li"
            key={pillar.id}
            className={cn(
              "relative flex flex-col py-7 lg:px-9 lg:py-9",
              i > 0 && "border-t border-ink/15 lg:border-l lg:border-t-0",
              i === 0 && "lg:pl-0",
              i === pillars.length - 1 && "lg:pr-0",
            )}
          >
            <span aria-hidden className={cn("absolute left-0 top-0 h-[3px] w-12", BAR[pillar.id], i > 0 && "lg:left-9")} />
            {i < pillars.length - 1 ? (
              <span
                aria-hidden
                className={cn("absolute -right-[1.0625rem] top-9 z-10 hidden h-[2.125rem] w-[2.125rem] items-center justify-center rounded-full border border-ink/15 text-ink lg:flex", surface === "paper" ? "bg-paper" : "bg-canvas")}
              >
                <ArrowRight size={15} />
              </span>
            ) : null}
            <p className={cn("label", style.text)}>
              {pillar.index} · {pillar.label}
            </p>
            <h3 className="mt-3 text-display-sm text-ink">
              <span className="block">{lead}</span>
              <span className="block text-ink-muted">{rest.join(" ")}.</span>
            </h3>
            <p className="mt-3 text-lg font-medium leading-snug text-ink">{pillar.title}</p>
            <p className="mt-2 text-support text-ink-soft">{pillar.value}</p>
            <ul className="mt-5 space-y-2">
              {pillar.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-support text-ink">
                  <Check size={17} aria-hidden className={cn("mt-0.5 flex-none", style.text)} />
                  {o}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6">
              {pillar.services.map((s) => (
                <TextLink key={s.href} href={s.href} tone="ink">
                  {s.label}
                </TextLink>
              ))}
            </div>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}

export function Pillars({ tone = "canvas" }: { tone?: SectionTone }) {
  return (
    <Section tone={tone} spacing="compact" id="approach">
      <SectionHeading
        index="02"
        eyebrow="Build → Automate → Grow"
        title="Three capabilities."
        accent="One growth system."
        size="compact"
        description="Each layer is useful on its own. Connected, they make sure the attention you pay for becomes enquiries, the enquiries get answered, and you can see what’s working."
      />
      <PillarsTriptych surface={tone === "paper" ? "paper" : "canvas"} />
    </Section>
  );
}
