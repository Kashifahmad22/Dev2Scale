import { Container } from "@/components/ui/Container";
import type { SceneName } from "@/components/world/scenes";
import { cn } from "@/lib/utils";

export type SectionTone = "canvas" | "paper" | "night" | "void" | "card";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  tone?: SectionTone;
  spacing?: "default" | "tight" | "compact" | "none";
  /** Hairline at the top edge — used between same-tone sections. */
  divider?: boolean;
  /** 3D scene behind the section (components/world). */
  scene?: SceneName;
  className?: string;
  containerClassName?: string;
  /** Skip the inner Container for full-bleed layouts. */
  bleed?: boolean;
  "aria-labelledby"?: string;
}

const TONES: Record<SectionTone, string> = {
  canvas: "bg-canvas text-ink",
  paper: "bg-paper text-ink",
  card: "bg-card text-ink",
  night: "bg-night text-white",
  void: "bg-void text-white",
};

/** Standard section shell: tone background + vertical rhythm + container. */
export function Section({
  children,
  id,
  tone = "canvas",
  spacing = "default",
  divider = false,
  scene,
  className,
  containerClassName,
  bleed = false,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      data-gl={scene}
      aria-labelledby={rest["aria-labelledby"]}
      className={cn(
        "relative w-full",
        TONES[tone],
        spacing === "default" && "py-section",
        spacing === "tight" && "py-section-tight",
        spacing === "compact" && "py-7 lg:py-[3.25rem]",
        divider && (tone === "night" || tone === "void" ? "border-t border-line-dark" : "border-t"),
        id && "scroll-mt-20",
        className,
      )}
    >
      {bleed ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}
