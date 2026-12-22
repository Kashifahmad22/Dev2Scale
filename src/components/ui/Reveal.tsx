import { cn } from "@/lib/utils";

/** A block that drifts up gently as it scrolls in (`.rise` in globals.css). No client JS. */
export function Reveal({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  return <Tag className={cn("rise", className)}>{children}</Tag>;
}

/** Plain wrapper for a list of RevealItems. */
export function RevealGroup({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
}) {
  return <Tag className={className}>{children}</Tag>;
}

export { Reveal as RevealItem };
