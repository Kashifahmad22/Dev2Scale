import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Two-digit index shown before the eyebrow, e.g. "02". */
  index?: string;
  eyebrow: string;
  title: string;
  /** Rendered after the title in serif italic. */
  accent?: string;
  description?: React.ReactNode;
  /** Optional element (e.g. a link) under the description. */
  action?: React.ReactNode;
  tone?: "light" | "dark";
  /** "split": title left, description right on large screens. */
  layout?: "split" | "stacked";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}

/** Eyebrow row: short marker bar + optional index + mono label. */
export function Eyebrow({
  index,
  children,
  tone = "light",
  className,
}: {
  index?: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "label flex items-center gap-3",
        tone === "dark" ? "text-white/60" : "text-ink-muted",
        className,
      )}
    >
      <span aria-hidden className={cn("h-[3px] w-6 flex-none", tone === "dark" ? "bg-gradient-to-r from-brand-amber to-accent-bright" : "bg-gradient-to-r from-brand-orange to-accent")} />
      {index ? <span className={tone === "dark" ? "text-white/55" : "text-ink-muted"}>{index} /</span> : null}
      <span>{children}</span>
    </p>
  );
}

/**
 * Editorial section header. Left-aligned title with an indexed eyebrow; on
 * large screens the description sits in a right-hand column ("split").
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  description,
  action,
  tone = "light",
  layout = "split",
  as: Tag = "h2",
  id,
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <Reveal
      className={cn(
        "mb-12 lg:mb-16",
        layout === "split" && "lg:grid lg:grid-cols-12 lg:gap-10",
        className,
      )}
    >
      <div className={cn(layout === "split" && "lg:col-span-7")}>
        <Eyebrow index={index} tone={tone}>
          {eyebrow}
        </Eyebrow>
        <Tag
          id={id}
          className={cn(
            "mt-5 text-display-md",
            dark ? "text-white" : "text-ink",
            layout === "stacked" && "max-w-4xl",
          )}
        >
          {title}
          {accent ? (
            <>
              {" "}
              <span className={dark ? "text-white/45" : "text-ink-muted"}>{accent}</span>
            </>
          ) : null}
        </Tag>
      </div>
      {description || action ? (
        <div
          className={cn(
            "mt-6",
            layout === "split" ? "lg:col-span-4 lg:col-start-9 lg:mt-0 lg:pt-11" : "max-w-2xl",
          )}
        >
          {description ? (
            <div
              className={cn(
                "text-lead",
                dark ? "text-white/70" : "text-ink-soft",
              )}
            >
              {description}
            </div>
          ) : null}
          {action ? <div className="mt-5">{action}</div> : null}
        </div>
      ) : null}
    </Reveal>
  );
}
