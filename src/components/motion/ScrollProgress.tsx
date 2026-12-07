"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin reading-progress bar pinned to the top of the viewport. Transform
 * only (scaleX), sprung for smoothness; hidden under reduced motion.
 */
export function ScrollProgress() {
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.3,
  });
  if (reduce) return null;
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-brand-amber via-brand-orange to-brand-sky"
    />
  );
}
