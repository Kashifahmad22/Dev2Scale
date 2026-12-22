import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { publishedTestimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

/**
 * Genuine client quotes, with permission (data/testimonials.ts). Renders
 * nothing until one exists: no empty gap, no placeholder. Pass `href` to show
 * only the quotes for one case study.
 */
export function VerifiedQuoteSlot({ href, tone = "canvas" }: { href?: string; tone?: "paper" | "canvas" }) {
  const quotes = href ? publishedTestimonials.filter((t) => t.href === href) : publishedTestimonials;
  if (quotes.length === 0) return null;

  return (
    <section aria-label="Client feedback" className={cn("py-section-tight", tone === "paper" ? "bg-paper" : "bg-canvas")}>
      <Container>
        <div className={cn("grid gap-x-12 gap-y-10", quotes.length > 1 && "lg:grid-cols-2")}>
          {quotes.map((t) => (
            <figure key={`${t.business}-${t.name}`} className="border-t border-ink pt-6">
              <blockquote className="font-display text-[clamp(1.375rem,1rem+1.2vw,2rem)] font-medium leading-snug tracking-[-0.02em] text-ink">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-4">
                {t.image ? <Image src={t.image} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" /> : null}
                <span className="text-sm text-ink-muted">
                  <span className="block text-base font-semibold text-ink">
                    {t.name}
                    {t.role ? <span className="font-normal text-ink-soft">, {t.role}</span> : null}
                  </span>
                  {t.business} · {t.project} · shared with permission
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
