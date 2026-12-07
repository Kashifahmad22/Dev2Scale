import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JourneyLine } from "@/components/visuals/JourneyLine";
import { heroContent } from "@/content/home";

/**
 * Chapter 1 — Understand. A point-of-view headline, then the customer
 * journey line across the foot of the hero: customers travel it and some
 * fall out at the gaps. The next chapter pins that same line.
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
      <Container className="relative pt-[calc(var(--header-height)+2.5rem)] lg:pt-[calc(var(--header-height)+4rem)]">
        <p className="flex animate-fade-up items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-white/55">
          <span className="h-1.5 w-1.5 rounded-full bg-danger-bright" />
          {heroContent.eyebrow}
        </p>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 className="font-display text-display-2xl font-semibold lg:col-span-8">
            {lines.map((line, i) => (
              <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <span
                  className={`block motion-safe:animate-rise-in ${i === lines.length - 1 ? "text-white/45" : "text-white"}`}
                  style={{ animationDelay: `${120 + i * 110}ms` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div className="lg:col-span-4 lg:pb-3">
            {/* No opacity entrance: this paragraph is the mobile LCP element (see motion-system rule 2). */}
            <p className="max-w-[30rem] text-lead text-white/75">
              {heroContent.intro}
            </p>
            <div className="mt-8 flex animate-fade-up flex-col gap-3 [animation-delay:560ms] sm:flex-row lg:flex-col lg:items-start">
              <Button href={heroContent.primaryCta.href} size="lg" variant="inverse">
                {heroContent.primaryCta.label}
              </Button>
              <Button href={heroContent.secondaryCta.href} size="lg" variant="outline-inverse">
                {heroContent.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>

        <figure className="mt-16 animate-fade-up border-t border-white/10 pb-14 pt-7 lg:pb-20 [animation-delay:700ms] lg:mt-20">
          <JourneyLine mode="flow" tone="dark" />
          <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-white/45">
            <span className="flex items-center gap-2">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-danger-bright" />
              Six places a customer slips away
            </span>
            <span>{heroContent.audience}</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
