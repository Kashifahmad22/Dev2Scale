"use client";

import { useEffect, useState } from "react";

/**
 * Hydration-safe reduced-motion flag. The server cannot know the visitor's
 * preference, so the first client render matches the server (motion on); the
 * real preference applies after mount and follows later changes.
 */
export function useSafeReducedMotion(): boolean {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);
  return reduce;
}
