"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const MarkScene = dynamic(() => import("@/components/visuals/MarkScene"), { ssr: false });

const STILL = "(prefers-reduced-motion: reduce)";

/** Any WebGL or loading failure leaves the poster in place. */
class SceneBoundary extends Component<{ children: React.ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Motion allowed and WebGL available. Slow GPUs keep the mark at a lower resolution (MarkScene). */
function canRender3D() {
  if (window.matchMedia(STILL).matches) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

/**
 * Hero centrepiece, and the only WebGL on the site. `children` is the
 * server-rendered SVG poster, painted with the page. The Three.js mark loads
 * after the page has finished and fades in over it; the poster stays only with
 * reduced motion or without WebGL.
 *
 * The mark stays alive while any of the hero is on screen and dims as it
 * leaves. Once the hero is gone the render loop and the scroll listener stop:
 * the rest of the page does no WebGL work at all.
 */
export function HeroStage({ children, className }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"poster" | "loading" | "live">("poster");
  const [active, setActive] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      // Phones get a few seconds to settle first; the poster is already on screen.
      const wait = window.innerWidth < 768 ? 3000 : 200;
      timer = setTimeout(() => canRender3D() && setMode("loading"), wait);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    const still = window.matchMedia(STILL);
    const onChange = () => still.matches && setMode("poster");
    still.addEventListener("change", onChange);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
      still.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    const hero = el?.closest("section");
    if (!el || !hero || typeof IntersectionObserver === "undefined") return;
    const still = window.matchMedia(STILL);
    let height = hero.offsetHeight;
    let frame = 0;
    const fade = () => {
      frame = 0;
      const gone = Math.min(1, Math.max(0, (window.scrollY / height - 0.3) / 0.65));
      el.style.opacity = still.matches ? "1" : String(1 - gone);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(fade);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        height = hero.offsetHeight;
        window.addEventListener("scroll", onScroll, { passive: true });
        setActive(true);
        fade();
      } else {
        window.removeEventListener("scroll", onScroll);
        setActive(false);
      }
    });
    io.observe(hero);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={root} aria-hidden data-stage={mode} data-active={active} className={cn("pointer-events-none", className)}>
      {/* Behind the headline (sm up) the mark is held at 60%; on phones it stands alone at full strength. */}
      <div className="absolute inset-0 sm:opacity-60">
        <div className={cn("absolute inset-0 grid place-items-center transition-opacity duration-700", mode === "live" && "opacity-0")}>
          {children}
        </div>
        {mode !== "poster" ? (
          <SceneBoundary onError={() => setMode("poster")}>
            <div className={cn("absolute inset-0 transition-opacity duration-700", mode === "live" ? "opacity-100" : "opacity-0")}>
              <MarkScene active={active} onReady={() => setMode("live")} onLost={() => setMode("poster")} />
            </div>
          </SceneBoundary>
        ) : null}
      </div>
    </div>
  );
}
