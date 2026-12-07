import { FlaskConical } from "lucide-react";
import { DEMO_LABEL } from "@/content/demos";
import { cn } from "@/lib/utils";

/** Light card that hosts a demo widget, always carrying the demo label. */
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
    <div className={cn("overflow-hidden rounded-xl border border-white/10 bg-card text-ink shadow-soft", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-paper/70 px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">{title}</p>
          {meta ? <p className="text-xs text-ink-muted">{meta}</p> : null}
        </div>
        <p className="inline-flex items-center gap-1.5 rounded-full border border-warning/25 bg-warning-soft px-2.5 py-1 text-[0.6875rem] font-medium text-warning">
          <FlaskConical size={12} aria-hidden />
          Demo
        </p>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
      {footer ? <div className="border-t bg-paper/40 px-4 py-3 sm:px-5">{footer}</div> : null}
      <p className="border-t px-4 py-2 text-[0.6875rem] text-ink-muted sm:px-5">{DEMO_LABEL}. Runs in your browser; nothing is sent.</p>
    </div>
  );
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
        "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors disabled:opacity-50",
        variant === "primary"
          ? "bg-accent text-white hover:bg-accent-hover"
          : "border border-strong text-ink hover:border-ink",
      )}
    >
      {children}
    </button>
  );
}
