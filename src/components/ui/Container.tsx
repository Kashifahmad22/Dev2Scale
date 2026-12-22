import { cn } from "@/lib/utils";

/**
 * Centred page container: max 77.5rem with responsive gutters. `z-[2]` lifts
 * content above the 3D world, which sits above section backgrounds.
 */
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
    <Tag className={cn("relative z-[2] mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10", className)}>
      {children}
    </Tag>
  );
}
