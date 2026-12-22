/**
 * Layout wrappers for lists and blocks. They render static markup: section
 * content never fades or rises in (see the motion-system skill).
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  return <Tag className={className}>{children}</Tag>;
}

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
