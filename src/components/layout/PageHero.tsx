import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  breadcrumbs?: Crumb[];
  eyebrow: string;
  title: string;
  accent?: string;
  intro: React.ReactNode;
  actions?: React.ReactNode;
  /** Right-hand column on large screens (illustration, facts, links). */
  aside?: React.ReactNode;
  /** Slim facts row under the actions, e.g. price and basis. */
  facts?: { label: string; value: string }[];
  /** Surface: night by default; canvas and paper for text-only pages. */
  tone?: "canvas" | "paper" | "night";
  /** Give the aside half the width (large product visuals). */
  wideAside?: boolean;
  /** Shorter hero for index pages: smaller title, less padding. */
  compact?: boolean;
  className?: string;
}

/** Inner-page hero: breadcrumbs, indexed eyebrow, display h1 and intro. */
export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  accent,
  intro,
  actions,
  aside,
  facts,
  tone = "night",
  wideAside = false,
  compact = false,
  className,
}: PageHeroProps) {
  const dark = tone === "night";
  return (
    <section
      className={cn(
        "relative overflow-hidden pt-[calc(var(--header-height)+2rem)]",
        compact ? "pb-10 lg:pb-14" : "pb-14 lg:pb-[4.5rem]",
        dark ? "bg-void text-white" : cn("border-b", tone === "paper" ? "bg-paper" : "bg-canvas"),
        className,
      )}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0",
          dark
            ? "grid-paper-dark [mask-image:radial-gradient(70%_70%_at_70%_40%,black,transparent_85%)]"
            : "grid-paper [mask-image:linear-gradient(to_bottom,black,transparent_85%)]",
        )}
      />
      {dark ? (
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(38%_60%_at_0%_100%,rgba(250,90,30,0.16),transparent_70%),radial-gradient(45%_60%_at_100%_0%,rgba(7,87,242,0.24),transparent_70%)]" />
      ) : null}
      <Container className="relative">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} tone={dark ? "dark" : "light"} /> : null}
        <div className={cn(compact ? "mt-7" : "mt-8 sm:mt-10", aside ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-12" : null)}>
          <div className={cn(aside ? (wideAside ? "lg:col-span-6" : "lg:col-span-7") : "max-w-4xl")}>
            <Eyebrow tone={dark ? "dark" : "light"}>{eyebrow}</Eyebrow>
            <h1 className={cn("mt-6", compact ? "max-w-[24ch] text-display-md" : aside ? "text-display-lg" : "max-w-[18ch] text-display-xl", dark ? "text-white" : "text-ink")}>
              {title}
              {accent ? (
                <>
                  {" "}
                  <span className={dark ? "text-white/65" : "text-ink-muted"}>{accent}</span>
                </>
              ) : null}
            </h1>
            <div className={cn("mt-6 max-w-2xl text-lead", dark ? "text-white/75" : "text-ink-soft")}>{intro}</div>
            {actions ? <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div> : null}
            {facts?.length ? (
              <dl className={cn("mt-10 grid max-w-2xl grid-cols-2 gap-6 border-t pt-6 sm:flex sm:gap-10", dark && "border-white/15")}>
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className={cn("text-sm", dark ? "text-white/70" : "text-ink-muted")}>{f.label}</dt>
                    <dd className={cn("mt-1 font-display text-lg font-semibold tracking-tight", dark ? "text-white" : "text-ink")}>{f.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
          {aside ? <div className={cn("mt-12 lg:mt-0", wideAside ? "lg:col-span-6" : "lg:col-span-5")}>{aside}</div> : null}
        </div>
      </Container>
    </section>
  );
}
