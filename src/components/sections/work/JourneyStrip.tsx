import { touchpoints } from "@/content/journey";
import { cn } from "@/lib/utils";

/**
 * The homepage's customer journey, reduced to a strip: the touchpoints a
 * project strengthens are lit, the rest stay quiet. Ties every case study
 * back to the one story ("Good businesses lose customers in the gaps").
 * Seven equal columns; on small screens only the lit labels are shown.
 */
export function JourneyStrip({
  lit,
  tone = "light",
  className,
}: {
  lit: readonly string[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  const last = touchpoints.length - 1;
  return (
    <div className={className}>
      <p className="sr-only">Journey stages this work strengthens: {lit.join(", ")}.</p>
      <ol aria-hidden className="grid grid-cols-7">
        {touchpoints.map((t, i) => {
          const on = lit.includes(t);
          const joined = i < last && on && lit.includes(touchpoints[i + 1]);
          return (
            <li key={t} className="relative flex min-w-0 flex-col items-center">
              {i < last ? (
                <span
                  className={cn(
                    "absolute left-1/2 top-[4.5px] h-px w-full",
                    joined ? (dark ? "bg-signal-bright" : "bg-accent") : dark ? "bg-white/15" : "bg-ink/15",
                  )}
                />
              ) : null}
              <span
                className={cn(
                  "relative h-2.5 w-2.5 rounded-full border",
                  on
                    ? dark
                      ? "border-signal-bright bg-signal-bright"
                      : "border-accent bg-accent"
                    : dark
                      ? "border-white/30 bg-night"
                      : "border-ink/25 bg-canvas",
                )}
              />
              <span
                className={cn(
                  "mt-2 px-0.5 text-center font-mono text-[0.5625rem] uppercase leading-tight tracking-[0.04em] max-[359px]:px-0 max-[359px]:text-[0.5rem] max-[359px]:tracking-normal",
                  on ? (dark ? "text-white" : "text-ink") : dark ? "text-white/55" : "text-ink-muted",
                  !on && "max-sm:invisible",
                )}
              >
                {t}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
