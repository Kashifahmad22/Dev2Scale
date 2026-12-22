"use client";

import { useMemo } from "react";
import { useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";

const LAST = 4;

/** Rests briefly on each card, then turns to the next. */
const STOPS = Array.from({ length: LAST + 1 }, (_, i) => i).flatMap((i) => [i / LAST - 0.045, i / LAST + 0.045]);
const VALUES = Array.from({ length: LAST + 1 }, (_, i) => i).flatMap((i) => [i, i]);

/** Scroll position through the section → `--p` (0 to 4) on it. Renders nothing. */
export default function DialMotion({ section }: { section: HTMLElement }) {
  const target = useMemo(() => ({ current: section }), [section]);
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });
  const step = useTransform(scrollYProgress, STOPS, VALUES);
  const smooth = useSpring(step, { stiffness: 170, damping: 30, mass: 0.4 });
  useMotionValueEvent(smooth, "change", (v) => section.style.setProperty("--p", v.toFixed(4)));
  return null;
}
