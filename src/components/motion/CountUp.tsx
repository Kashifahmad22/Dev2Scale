"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

/**
 * Rolls the numeric part of a *real* figure up from zero the first time it
 * scrolls into view (e.g. "₹2L+" → ₹0L+ … ₹2L+). The server renders the
 * final value, so it is correct without JavaScript and for crawlers.
 * Only use with sourced numbers — see case-study-integrity.
 */
export function CountUp({
  value,
  duration = 1.4,
  className,
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const match = value.match(/^(\D*)([\d.,]+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useSafeReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!match || !inView || reduce) return;
    const [, prefix, num, suffix] = match;
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = num.includes(".") ? num.split(".")[1].length : 0;
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(`${prefix}${v.toFixed(decimals)}${suffix}`),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="tabular-nums">
        {display}
      </span>
    </span>
  );
}
