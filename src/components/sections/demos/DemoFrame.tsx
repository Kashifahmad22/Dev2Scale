import { FlaskConical } from "lucide-react";
import { DEMO_LABEL } from "@/data/demos";
import { cn } from "@/lib/utils";

/**
 * One flat dark surface that hosts a demo and always carries the demo label.
 * Children run to the edges: split them with `DemoPane`s and hairlines, never
 * with another bordered box.
 */
export function DemoFrame({
  title,
  meta,
  children,
  footer,
  className,
}: {
  title: string;
  meta?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("theme-dark overflow-hidden rounded border border-line bg-card text-ink", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">{title}</p>
          {meta ? <p className="text-xs text-ink-muted">{meta}</p> : null}
        </div>
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-warning">
          <FlaskConical size={12} aria-hidden />
          Demo
        </p>
      </div>
      {children}
      {footer ? <div className="border-t border-line px-4 py-3 sm:px-5">{footer}</div> : null}
      <p className="border-t border-line px-4 py-2 text-xs text-ink-muted sm:px-5">{DEMO_LABEL}. Runs in your browser; nothing is sent.</p>
    </div>
  );
}

/** A region of a demo. `side` panes sit after the main one, behind a hairline. */
export function DemoPane({ side = false, className, children }: { side?: boolean; className?: string; children: React.ReactNode }) {
  return <div className={cn("min-w-0 p-4 sm:p-5", side && "border-t border-line sm:border-l sm:border-t-0", className)}>{children}</div>;
}

export function DemoButton({
  children,
  onClick,
  variant = "primary",
  disabled,
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex h-11 items-center gap-2 px-4 text-sm font-medium transition-colors disabled:opacity-50",
        variant === "primary"
          ? "rounded-full bg-accent text-white hover:bg-accent-hover"
          : "rounded border border-strong text-ink hover:border-ink",
      )}
    >
      {children}
    </button>
  );
}
