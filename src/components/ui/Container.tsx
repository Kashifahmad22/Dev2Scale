import { cn } from "@/lib/utils";

/** Centred page container: max 77.5rem with responsive gutters. */
export function Container({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "header" | "footer" | "nav";
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10", className)}>
      {children}
    </Tag>
  );
}
