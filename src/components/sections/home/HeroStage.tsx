"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const MarkScene = dynamic(() => import("@/components/visuals/MarkScene"), { ssr: false });

const CAPABLE = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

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

/** Tablet up, motion allowed, data saver off, and a real GPU (software rendering is refused). */
function canRender3D() {
  if (!window.matchMedia(CAPABLE).matches) return false;
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (connection?.saveData) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

/**
 * Hero centrepiece, and the only WebGL on the site. `children` is the
 * server-rendered SVG poster, painted with the page. On capable screens the
 * Three.js mark loads after the page has finished and fades in over it.
 *
 * Both fade to nothing over the first 60% of the hero's scroll. At zero, or
 * when the hero is off screen, the render loop stops and so does the scroll
 * listener: the rest of the page does no WebGL work at all.
 */
export function HeroStage({ children, className }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"poster" | "loading" | "live">("poster");
  const [active, setActive] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      timer = setTimeout(() => canRender3D() && setMode("loading"), 200);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    const capable = window.matchMedia(CAPABLE);
    const onChange = () => !capable.matches && setMode("poster");
    capable.addEventListener("change", onChange);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
      capable.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    const hero = el?.closest("section");
    if (!el || !hero || typeof IntersectionObserver === "undefined") return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let height = hero.offsetHeight;
    let frame = 0;
    const fade = () => {
      frame = 0;
      const gone = Math.min(1, Math.max(0, (window.scrollY / height - 0.1) / 0.5));
      el.style.opacity = still.matches ? "1" : String(1 - gone);
      setActive(gone < 1);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(fade);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        height = hero.offsetHeight;
        window.addEventListener("scroll", onScroll, { passive: true });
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
  );
}
