"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Hydration-safe reduced-motion flag. The server cannot know the visitor's
 * preference, so the first client render must match the server (motion
 * on); after mount the real preference applies. Use this — not Framer's
 * useReducedMotion — whenever the flag changes what is *rendered*.
 */
export function useSafeReducedMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? Boolean(prefersReduced) : false;
}
