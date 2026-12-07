"use client";

import { useCallback, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Contained hover spotlight (the Aceternity / Magic UI "spotlight card"
 * pattern): a soft radial highlight follows the pointer *inside* the
 * element only. Writes two CSS variables — no React re-renders — and is
 * purely decorative, so touch and keyboard users lose nothing.
 */
export function Spotlight({
  children,
  className,
  tone = "light",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const onMove = useCallback((e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
  }, []);

  return (
    <Tag
      ref={ref}
      onPointerMove={onMove}
      className={cn("group/spot relative isolate", className)}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100 motion-reduce:hidden",
          tone === "dark"
            ? "[background:radial-gradient(320px_circle_at_var(--spot-x,50%)_var(--spot-y,50%),rgba(92,208,227,0.12),transparent_70%)]"
            : "[background:radial-gradient(320px_circle_at_var(--spot-x,50%)_var(--spot-y,50%),rgba(11,95,232,0.08),transparent_70%)]",
        )}
      />
      {children}
    </Tag>
  );
}
