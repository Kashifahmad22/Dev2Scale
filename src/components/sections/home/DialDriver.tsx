"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const DialMotion = dynamic(() => import("@/components/sections/home/DialMotion"), { ssr: false });

/** Loads the scroll spring only where the arc layout applies (same query as globals.css). */
export function DialDriver() {
  const marker = useRef<HTMLSpanElement>(null);
  const [section, setSection] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)");
    const update = () => setSection(query.matches ? (marker.current?.parentElement ?? null) : null);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return (
    <span ref={marker} hidden>
      {section ? <DialMotion section={section} /> : null}
    </span>
  );
}
