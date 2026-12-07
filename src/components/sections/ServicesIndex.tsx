import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { services } from "@/content/services";
import { pillarStyles } from "@/lib/pillars";
import { cn } from "@/lib/utils";

/** Editorial index of the five service pages — large link rows. */
export function ServicesIndex({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <RevealGroup as="ul" className="border-t border-ink/15">
      {services.map((s, i) => {
        const pillar = pillarStyles[s.pillar];
        return (
          <RevealItem as="li" key={s.slug} className="border-b border-ink/15">
            <Link
              href={`/services/${s.slug}`}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-9"
            >
              <span className="flex items-center gap-4 font-mono text-xs text-ink-muted sm:col-span-1">
                {String(i + 1).padStart(2, "0")}
                <span className={cn("label flex items-center gap-2 sm:hidden", pillar.text)}>
                  <span aria-hidden className={cn("h-1.5 w-1.5 rounded-[1px]", pillar.dot)} />
                  {pillar.label}
                </span>
              </span>
              <span className="row-span-2 self-center sm:hidden">
                <ArrowCircle />
              </span>
              <Heading className="font-display text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] font-medium leading-none tracking-[-0.03em] text-ink transition-colors group-hover:text-accent sm:col-span-5">
                {s.name}
              </Heading>
              <p className="col-span-2 text-support text-ink-soft sm:col-span-4">{s.tagline}</p>
              <span className="hidden items-center justify-end gap-3 sm:col-span-2 sm:flex">
                <span className={cn("label flex items-center gap-2", pillar.text)}>
                  <span aria-hidden className={cn("h-1.5 w-1.5 rounded-[1px]", pillar.dot)} />
                  {pillar.label}
                </span>
                <ArrowCircle />
              </span>
            </Link>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}

function ArrowCircle() {
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-strong text-ink transition-all duration-300 ease-clean group-hover:border-accent group-hover:bg-accent group-hover:text-white">
      <ArrowUpRight size={18} aria-hidden />
    </span>
  );
}
