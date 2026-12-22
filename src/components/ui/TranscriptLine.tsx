import { cn } from "@/lib/utils";

/**
 * One line of a call or chat: who spoke, then what they said, split from the
 * next by a hairline. `lead` marks our side of the conversation.
 */
export function TranscriptLine({
  who,
  lead = false,
  children,
  style,
  className,
}: {
  who: string;
  lead?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <li
      style={style}
      className={cn("grid gap-x-4 border-t border-line py-2.5 first:border-t-0 sm:grid-cols-[5.25rem_minmax(0,1fr)] sm:py-3", className)}
    >
      <span className={cn("font-mono text-xs uppercase leading-6 tracking-[0.08em]", lead ? "text-signal" : "text-ink-muted")}>{who}</span>
      <span className={cn("text-sm leading-6", lead ? "text-ink" : "text-ink-soft")}>{children}</span>
    </li>
  );
}
