"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Component, useEffect, useState } from "react";

const World = dynamic(() => import("@/components/world/World"), { ssr: false });

/** Any WebGL or loading failure leaves the plain page, with its posters. */
class WorldBoundary extends Component<{ children: React.ReactNode; onError: () => void }, { failed: boolean }> {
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

/** Motion allowed, data saver off, and a real GPU (software rendering is refused). */
function canRender3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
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

const FIRST_TOUCH = ["scroll", "pointerdown", "touchstart", "keydown"] as const;

/**
 * Mounts the 3D world once and keeps it across pages. Desktops load it when the
 * page has finished; phones on the first scroll or tap, so opening the site
 * stays quick on a slow connection. Until then, and wherever 3D can't run, each
 * slot shows its poster. `html[data-world="live"]` hides the posters.
 */
export function WorldLoader() {
  const path = usePathname();
  const [mode, setMode] = useState<"off" | "loading" | "live">("off");
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const small = window.matchMedia("(max-width: 1023px)").matches;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      FIRST_TOUCH.forEach((e) => window.removeEventListener(e, start));
      timer = setTimeout(() => {
        if (!canRender3D()) return;
        setCompact(small);
        setMode("loading");
      }, small ? 0 : 200);
    };
    if (small) FIRST_TOUCH.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    else if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
      FIRST_TOUCH.forEach((e) => window.removeEventListener(e, start));
    };
  }, []);

  useEffect(() => {
    if (mode === "live") document.documentElement.dataset.world = "live";
    else delete document.documentElement.dataset.world;
  }, [mode]);

  // Cards marked data-tilt lean towards the pointer.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let last: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const card = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-tilt]") : null;
      if (last && last !== card) last.style.transform = "";
      last = card;
      if (!card) return;
      const x = (e.clientX - card.getBoundingClientRect().left) / card.offsetWidth - 0.5;
      const y = (e.clientY - card.getBoundingClientRect().top) / card.offsetHeight - 0.5;
      card.style.transform = `perspective(1100px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateZ(12px)`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  if (mode === "off") return null;
  return (
    <WorldBoundary onError={() => setMode("off")}>
      <div aria-hidden className="world" data-live={mode === "live"}>
        <World path={path} compact={compact} onReady={() => setMode("live")} onLost={() => setMode("off")} />
      </div>
    </WorldBoundary>
  );
}
