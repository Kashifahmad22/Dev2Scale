import { cn } from "@/lib/utils";

/**
 * Infinite horizontal ticker (pattern popularised by Magic UI / React Bits),
 * pure CSS: the list is rendered twice and translated by -50%. Pauses on
 * hover; static and wrapping under reduced motion. Server component.
 */
export function Marquee({
  items,
  duration = 40,
  className,
  itemClassName,
  label,
}: {
  items: string[];
  duration?: number;
  className?: string;
  itemClassName?: string;
  /** Accessible name; the moving copies are hidden from assistive tech. */
  label: string;
}) {
  return (
    <div className={cn("group relative overflow-hidden", className)}>
      <p className="sr-only">
        {label}: {items.join(", ")}.
      </p>
      <div
        aria-hidden
        className="flex w-max motion-safe:animate-marquee motion-safe:group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap"
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className={cn(
              "flex flex-none items-center",
              copy === 1 && "motion-reduce:hidden",
            )}
          >
            {items.map((item) => (
              <li
                key={item}
                className={cn(
                  "flex items-center whitespace-nowrap",
                  itemClassName,
                )}
              >
                {item}
                <span className="mx-6 h-1.5 w-1.5 rounded-full bg-current opacity-30 sm:mx-8" />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[var(--marquee-fade)] to-transparent motion-reduce:hidden" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[var(--marquee-fade)] to-transparent motion-reduce:hidden" />
    </div>
  );
}
