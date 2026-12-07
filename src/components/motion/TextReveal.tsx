"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Scroll-linked text reveal (the "words light up as you read" pattern from
 * Magic UI / React Bits): each word goes from faint to full opacity as the
 * paragraph crosses the viewport. Opacity only. Renders plain, fully
 * visible text under reduced motion. `muted` words keep a muted end tone.
 */
export function TextReveal({
  text,
  muted,
  className,
  as: Tag = "p",
  tone = "light",
  id,
}: {
  id?: string;
  text: string;
  /** Trailing text rendered in the muted tone (two-tone heading style). */
  muted?: string;
  className?: string;
  as?: "p" | "h2";
  tone?: "light" | "dark";
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = text.split(" ").map((w) => ({ w, muted: false }));
  const mutedWords = muted
    ? muted.split(" ").map((w) => ({ w, muted: true }))
    : [];
  const all = [...words, ...mutedWords];

  const strong = tone === "dark" ? "text-white" : "text-ink";
  const soft = tone === "dark" ? "text-white/45" : "text-ink-muted";

  if (reduce) {
    return (
      <Tag id={id} className={cn(className, strong)}>
        {text} {muted ? <span className={soft}>{muted}</span> : null}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} id={id} className={cn(className, strong)}>
      <span className="sr-only">
        {text} {muted}
      </span>
      <span aria-hidden>
        {all.map((item, i) => (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[i / all.length, (i + 1) / all.length]}
            className={item.muted ? soft : undefined}
          >
            {item.w}
          </Word>
        ))}
      </span>
    </Tag>
  );
}

function Word({
  children,
  progress,
  range,
  className,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className={className}>
        {children}
      </motion.span>{" "}
    </>
  );
}
