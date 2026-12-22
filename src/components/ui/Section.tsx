import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  spacing?: "default" | "tight" | "compact" | "none";
  /** Hairline at the top edge — used between same-tone sections. */
  divider?: boolean;
  className?: string;
  containerClassName?: string;
  /** Skip the inner Container for full-bleed layouts. */
  bleed?: boolean;
  "aria-labelledby"?: string;
}

/** Standard section shell: rhythm + container. The two grounds alternate in globals.css. */
export function Section({
  children,
  id,
  spacing = "default",
  divider = false,
  className,
  containerClassName,
  bleed = false,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={rest["aria-labelledby"]}
      className={cn(
        "relative w-full",
        spacing === "default" && "py-section",
        spacing === "tight" && "py-section-tight",
        spacing === "compact" && "py-7 lg:py-10",
        divider && "border-t",
        id && "scroll-mt-20",
        className,
      )}
    >
      {bleed ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}
