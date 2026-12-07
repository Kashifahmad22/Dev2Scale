import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { credibilityPoints, toolset } from "@/content/home";

const PHRASES = [
  "Prices are on the page.",
  "Results come with their source.",
  "Demos you can click through.",
  "Everything is built in your name.",
];

/**
 * Proof as an editorial statement with footnotes. No logos, ratings or
 * statistics — four things a visitor can verify, each linking to where.
 * Top padding clears the hero console that overlaps into this section.
 */
export function Credibility() {
  return (
    <section aria-labelledby="credibility-title" className="bg-canvas py-section">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <h2 id="credibility-title" className="flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Before you call us
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-9">
            <p className="font-display text-[clamp(1.75rem,1.1rem+2.4vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.03em] text-ink-muted">
              {credibilityPoints.map((point, i) => (
                <span key={point.title}>
                  <Link
                    href={point.href}
                    className="text-ink decoration-accent decoration-2 underline-offset-[0.18em] transition-colors hover:text-accent hover:underline"
                  >
                    {PHRASES[i]}
                    <sup className="ml-0.5 font-mono text-[0.35em] font-normal tracking-normal text-accent">{i + 1}</sup>
                  </Link>{" "}
                </span>
              ))}
              <span>No invented numbers, logos or reviews — just what you can check.</span>
            </p>
          </Reveal>
        </div>

        <RevealGroup as="ol" className="mt-14 grid gap-x-8 gap-y-6 border-t pt-8 sm:grid-cols-2 lg:ml-[25%] lg:grid-cols-4">
          {credibilityPoints.map((point, i) => (
            <RevealItem as="li" key={point.title} className="flex gap-3">
              <span className="font-mono text-xs text-accent">{i + 1}</span>
              <span>
                <span className="block text-sm leading-relaxed text-ink-soft">{point.body}</span>
                <Link href={point.href} className="group mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent">
                  {point.link}
                  <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </span>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-14 flex flex-col gap-3 lg:ml-[25%] lg:flex-row lg:items-baseline lg:gap-8">
          <p className="flex-none font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-muted">Tools we build with</p>
          <p className="text-support text-ink-soft">
            {toolset.join("  ·  ")}
            <span className="mt-1 block text-xs text-ink-muted">Listed because we use them in client work — not as partnerships or endorsements.</span>
          </p>
        </div>
      </Container>
    </section>
  );
}
