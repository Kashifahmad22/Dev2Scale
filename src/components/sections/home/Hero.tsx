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
      <Container className="relative pt-[calc(var(--header-height)+1.25rem)] lg:pt-[calc(var(--header-height)+2.5rem)]">
        <p className="label flex items-center gap-3 text-white/70">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-danger-bright" />
          {heroContent.eyebrow}
        </p>

        <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h1 className="font-display text-display-2xl font-semibold lg:col-span-8">
            {lines.map((line, i) => (
              <span key={line} className={cn("block", i === lines.length - 1 ? "text-white/65" : "text-white")}>
                {line}{" "}
              </span>
            ))}
          </h1>

          <div className="lg:col-span-4 lg:pb-3">
            <p className="max-w-[30rem] text-lead text-white/80">{heroContent.intro}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
              <Button href={primaryCta.href} size="lg" variant="inverse">
                {primaryCta.label}
              </Button>
              <Button href={heroContent.secondaryCta.href} size="lg" variant="outline-inverse">
                {heroContent.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>

        <figure className="mt-8 border-t border-white/10 pt-5 lg:mt-12">
          <JourneyLine mode="flow" tone="dark" />
          <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-white/70">
            <span className="flex items-center gap-2">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-danger-bright" />
              Six places a customer slips away
            </span>
            <span>{heroContent.audience}</span>
          </figcaption>
        </figure>

        <ul className="mt-5 grid grid-cols-3 border-t border-white/10">
          {pillars.map((p, i) => (
            <li
              key={p.id}
              className={cn(
                "relative py-4 sm:py-5",
                i > 0 && "border-l border-white/10 pl-4 sm:pl-6",
              )}
            >
              <span aria-hidden className={cn("absolute top-[-1px] h-[3px] w-8", BAR[p.id])} />
              <p className="font-display text-lg font-semibold">{p.label}</p>
              <p className="mt-1 text-xs leading-5 text-white/70 sm:text-sm">{p.services.map((s) => s.label).join(" · ")}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
