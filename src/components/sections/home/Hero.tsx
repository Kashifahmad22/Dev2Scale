import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { primaryCta } from "@/config/site";
import { heroContent, heroPillars } from "@/data/home";
import { cn } from "@/lib/utils";

const BAR = { build: "bg-accent-bright", automate: "bg-signal-bright", grow: "bg-ember-bright" } as const;

/**
 * Hero, built for a ten-second read: the line, what we build and for whom,
 * one main action, and the three pillars in plain words. All of it fits the
 * first screen on a phone and a laptop. Nothing moves.
 */
export function Hero() {
  const lines = heroContent.headline;
  return (
    <section className="relative overflow-hidden bg-night text-white">
      {/* Brand light, from the logo: ember rising bottom-left, electric blue top-right. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(42%_55%_at_0%_100%,rgba(250,90,30,0.20),transparent_70%),radial-gradient(40%_45%_at_100%_0%,rgba(28,147,255,0.14),transparent_70%)]"
      />
      <div
        aria-hidden
        className="grid-paper-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(80%_70%_at_70%_30%,black,transparent_85%)]"
      />
      <Container className="relative pt-[calc(var(--header-height)+0.75rem)] sm:pt-[calc(var(--header-height)+2.5rem)] lg:pt-[calc(var(--header-height)+6.5rem)]">
        <p className="text-sm font-medium text-white/75">{heroContent.eyebrow}</p>

        <div className="mt-3 grid gap-4 sm:mt-5 sm:gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h1 className="font-display text-[clamp(2.375rem,1rem+5vw,5.375rem)] font-semibold leading-[0.96] tracking-[-0.045em] max-[359px]:text-[2.125rem] lg:col-span-7">
            {lines.map((line, i) => (
              <span key={line} className={cn("block", i === lines.length - 1 ? "text-white/65" : "text-white")}>
                {line}{" "}
              </span>
            ))}
          </h1>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-[34rem] text-body text-white/85 sm:text-lead">{heroContent.intro}</p>
            <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
              <Button href={primaryCta.href} size="lg" variant="inverse">
                {primaryCta.label}
              </Button>
              <Button href={heroContent.secondaryCta.href} size="lg" variant="outline-inverse">
                {heroContent.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>

        <ul className="mt-6 grid border-t border-white/15 sm:mt-10 sm:grid-cols-3 lg:mt-20">
          {heroPillars.map((p, i) => (
            <li
              key={p.id}
              className={cn("relative border-white/10 max-sm:border-t max-sm:first:border-t-0", i > 0 && "sm:border-l sm:pl-6")}
            >
              <span aria-hidden className={cn("absolute max-sm:inset-y-3 max-sm:left-0 max-sm:w-[3px] sm:top-[-2px] sm:h-[3px] sm:w-10", BAR[p.id])} />
              <Link
                href={p.href}
                prefetch={false}
                className="group flex h-full items-center justify-between gap-3 py-2.5 max-sm:pl-4 sm:items-start sm:py-6 sm:pr-5"
              >
                <span>
                  <span className="block font-display text-lg font-semibold sm:text-2xl">{p.label}</span>
                  <span className="block text-sm leading-snug text-white/75 sm:mt-1.5 sm:max-w-[34ch] sm:text-support">{p.line}</span>
                </span>
                <ArrowRight size={16} aria-hidden className="flex-none text-white/50 transition-colors group-hover:text-white sm:mt-2" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
