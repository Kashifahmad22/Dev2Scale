import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Package } from "@/content/agency";
import { cn } from "@/lib/utils";

const PRICE_TYPE_LABEL = {
  "one-time": "One-time",
  monthly: "Monthly",
  custom: "Custom",
} as const;

/**
 * A package as a scope document rather than a SaaS tier: who it's for, the
 * outcome, what's included, then price with its billing basis.
 */
export function PricingCard({
  pkg,
  href = "/contact",
  className,
}: {
  pkg: Package;
  href?: string;
  className?: string;
}) {
  const featured = Boolean(pkg.badge === "Recommended");
  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-xl border bg-card p-6 sm:p-7",
        featured && "border-accent/40 shadow-lift",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="label text-ink-muted">{PRICE_TYPE_LABEL[pkg.priceType]} · {pkg.pillar === "build" ? "Build" : "Grow"}</span>
        {pkg.badge ? (
          <span
            className={cn(
              "label rounded-full px-2.5 py-1",
              featured ? "bg-accent text-white" : "bg-paper text-ink-soft",
            )}
          >
            {pkg.badge}
          </span>
        ) : null}
      </div>

      <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">{pkg.name}</h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{pkg.outcome}</p>

      <div className="mt-6 border-t pt-5">
        <p className="font-display text-[1.75rem] font-semibold tracking-tight text-ink">{pkg.price}</p>
        <p className="mt-1 text-sm text-ink-muted">{pkg.billing}</p>
      </div>

      <p className="label mt-6 text-ink-muted">Best for</p>
      <p className="mt-2 text-sm text-ink-soft">{pkg.audience.join(" · ")}</p>

      <p className="label mt-6 text-ink-muted">Included</p>
      <ul className="mt-3 space-y-2.5">
        {pkg.includes.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
            <Check size={16} aria-hidden className="mt-0.5 flex-none text-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {pkg.notes?.length ? (
        <div className="mt-5 space-y-1.5">
          {pkg.notes.map((note) => (
            <p key={note} className="text-xs leading-relaxed text-ink-muted">
              {note}
            </p>
          ))}
        </div>
      ) : null}

      <div className="mt-auto pt-7">
        <Button href={href} variant={featured ? "primary" : "secondary"} className="w-full">
          {pkg.cta}
        </Button>
      </div>
    </article>
  );
}
