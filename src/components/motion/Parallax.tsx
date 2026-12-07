"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Gentle scroll parallax for decorative elements (chapter numerals). Moves
 * by at most `distance` px across the element's pass through the viewport.
 * Never applied to content; static under reduced motion.
 */
export function Parallax({
  children,
  className,
  distance = 80,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={reduce ? undefined : { y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
