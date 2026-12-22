"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Is the element at least `amount` in view? Used to pause ambient motion off
 * screen. Without IntersectionObserver it stays false: the static state is
 * already complete, so nothing breaks and nothing animates.
 */
export function useVisible(ref: RefObject<Element>, amount: number): boolean {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: amount });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount]);
  return visible;
}
