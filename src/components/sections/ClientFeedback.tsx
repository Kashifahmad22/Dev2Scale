import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { publishedTestimonials } from "@/content/testimonials";
import { cn } from "@/lib/utils";

/**
 * Genuine client feedback, with permission (content/testimonials.ts).
 * Renders NOTHING until at least one permissioned quote exists — no empty
 * carousel, no placeholder quotes, no "coming soon" filler on the homepage.
 */
export function ClientFeedback({ tone = "paper" }: { tone?: "paper" | "canvas" }) {
  if (publishedTestimonials.length === 0) return null;

  return (
    <section aria-labelledby="feedback-title" className={cn("py-section", tone === "paper" ? "bg-paper" : "bg-canvas")}>
      <Container>
        <h2 id="feedback-title" className="flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          In our clients’ words
        </h2>
        <div className={cn("mt-10 grid gap-x-12 gap-y-14", publishedTestimonials.length > 1 && "lg:grid-cols-2")}>
          {publishedTestimonials.map((t) => (
            <Reveal key={`${t.business}-${t.name}`}>
              <figure className="border-t border-ink pt-8">
                <blockquote className="font-display text-[clamp(1.375rem,1rem+1.2vw,2rem)] font-medium leading-snug tracking-[-0.02em] text-ink">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4">
                  {t.image ? (
                    <Image src={t.image} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
                  ) : null}
                  <span>
                    <span className="block font-semibold text-ink">
                      {t.name}
                      {t.role ? <span className="font-normal text-ink-soft">, {t.role}</span> : null}
                    </span>
                    <span className="block text-sm text-ink-muted">
                      {t.business} ·{" "}
                      {t.href ? (
                        <Link href={t.href} className="underline decoration-ink/30 underline-offset-2 hover:text-accent">
                          {t.project}
                        </Link>
                      ) : (
                        t.project
                      )}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
