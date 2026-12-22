"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const MarkScene = dynamic(() => import("@/components/visuals/MarkScene"), { ssr: false });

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

/** Desktop, motion allowed, data saver off, and a real GPU (software rendering is refused). */
function canRender3D() {
  if (!window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches) return false;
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
 * Hero centrepiece. `children` is the server-rendered SVG poster, painted with
 * the page. On capable desktops the Three.js sculpture loads after the page
 * has finished and fades in over it; everyone else keeps the poster.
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
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    io.observe(el);
    // Depth on phones: the poster drifts a little slower than the page.
    let frame = 0;
    const onScroll = () => {
      frame ||= requestAnimationFrame(() => {
        frame = 0;
        el.style.setProperty("--drift", `${Math.min(window.scrollY, 900) * 0.12}px`);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={root} aria-hidden data-stage={mode} className={cn("pointer-events-none", className)}>
      <div
        className={cn(
          "absolute inset-0 grid place-items-center transition-opacity duration-700 motion-safe:translate-y-[var(--drift,0)]",
          mode === "live" && "opacity-0",
        )}
      >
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
