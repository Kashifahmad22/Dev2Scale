"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const DialMotion = dynamic(() => import("@/components/sections/home/DialMotion"), { ssr: false });

/** Loads the scroll spring shortly before the arc arrives, and only where it applies (same query as globals.css). */
export function DialDriver() {
  const marker = useRef<HTMLSpanElement>(null);
  const [section, setSection] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const dial = marker.current?.parentElement;
    if (!dial) return;
    const query = window.matchMedia("(min-height: 310px) and (prefers-reduced-motion: no-preference)");
    let near = false;
    const update = () => setSection(near && query.matches ? dial : null);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near = true;
        io.disconnect();
        update();
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(dial);
    query.addEventListener("change", update);
    return () => {
      io.disconnect();
      query.removeEventListener("change", update);
    };
  }, []);
  return (
    <span ref={marker} hidden>
      {section ? <DialMotion section={section} /> : null}
    </span>
  );
}
