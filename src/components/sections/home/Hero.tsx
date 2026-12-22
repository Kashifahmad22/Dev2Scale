import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JourneyLine } from "@/components/visuals/JourneyLine";
import { primaryCta } from "@/config/site";
import { pillars } from "@/data/agency";
import { heroContent } from "@/data/home";
import { cn } from "@/lib/utils";

const BAR = { build: "bg-accent-bright", automate: "bg-signal-bright", grow: "bg-ember-bright" } as const;

/**
 * Hero: point of view, the customer journey line with customers falling out
 * at the gaps, and the three pillars as the answer. Text and buttons render
 * at full opacity on first paint; only the journey dots move.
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
      <Container className="relative pt-[calc(var(--header-height)+2rem)] lg:pt-[calc(var(--header-height)+2.5rem)]">
        <p className="label flex items-center gap-3 text-white/70">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-danger-bright" />
          {heroContent.eyebrow}
        </p>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="font-display text-display-2xl font-semibold lg:col-span-8">
            {lines.map((line, i) => (
              <span key={line} className={cn("block", i === lines.length - 1 ? "text-white/65" : "text-white")}>
                {line}{" "}
              </span>
            ))}
          </h1>

          <div className="lg:col-span-4 lg:pb-3">
            <p className="max-w-[30rem] text-lead text-white/80">{heroContent.intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
              <Button href={primaryCta.href} size="lg" variant="inverse">
                {primaryCta.label}
              </Button>
              <Button href={heroContent.secondaryCta.href} size="lg" variant="outline-inverse">
                {heroContent.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>

        <figure className="mt-10 border-t border-white/10 pt-6 lg:mt-14">
          <JourneyLine mode="flow" tone="dark" />
          <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-white/70">
            <span className="flex items-center gap-2">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-danger-bright" />
              Six places a customer slips away
            </span>
            <span>{heroContent.audience}</span>
          </figcaption>
        </figure>

        <ul className="mt-8 grid border-t border-white/10 sm:grid-cols-3">
          {pillars.map((p, i) => (
            <li
              key={p.id}
              className={cn(
                "relative flex items-baseline gap-3 py-4 sm:block sm:py-6",
                i > 0 && "border-t border-white/10 sm:border-l sm:border-t-0 sm:pl-6",
              )}
            >
              <span aria-hidden className={cn("absolute top-[-1px] h-[3px] w-8", BAR[p.id], i > 0 && "max-sm:hidden")} />
              <p className="w-24 flex-none font-display text-lg font-semibold sm:w-auto">{p.label}</p>
              <p className="text-sm text-white/70 sm:mt-1">{p.services.map((s) => s.label).join(" · ")}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
