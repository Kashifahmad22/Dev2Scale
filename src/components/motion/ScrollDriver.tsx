"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll-linked CSS animations for browsers without `animation-timeline`
 * (iPhones and iPads before iOS 26, older Firefox). Those browsers get the same
 * keyframes, paused, and this only tells them how far along to be: `--p` is the
 * element's trip through the screen, 0 to 100, like `cover` in a view timeline.
 *
 * Does nothing where the browser can do it alone, or with reduced motion.
 */
export function ScrollDriver() {
  const pathname = usePathname();
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = Array.from(document.querySelectorAll<HTMLElement>(".rise, .strike, .answer, .flow"));
    // The system flow is timed on its runway wherever the section holds.
    const track = (el: HTMLElement) => el.closest<HTMLElement>(".flow-runway") ?? el;
    // View timelines leave out the scroll padding under the header, so this does too.
    const inset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const visible = new Set<HTMLElement>();
    let frame = 0;

    const draw = (el: HTMLElement) => {
      const box = track(el);
      let top = 0;
      // offsetTop ignores transforms, so an element's own drift never feeds back into its timing.
      for (let node: HTMLElement | null = box; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
      const share = (window.scrollY + window.innerHeight - top) / (window.innerHeight - inset + box.offsetHeight);
      const p = Math.min(100, Math.max(0, share * 100));
      el.style.setProperty("--p", p.toFixed(2));
      if (el.classList.contains("flow")) {
        const css = getComputedStyle(el);
        el.toggleAttribute("data-waiting", p < Number(css.getPropertyValue("--out")) + Number(css.getPropertyValue("--out-run")));
      }
    };
    const drawVisible = () => {
      frame = 0;
      visible.forEach(draw);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(drawVisible);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const el = target as HTMLElement;
          if (isIntersecting) visible.add(el);
          else visible.delete(el);
          draw(el);
        }
      },
      { rootMargin: "25% 0px" },
    );

    const start = () => {
      root.classList.toggle("scroll-js", !still.matches);
      if (still.matches) {
        io.disconnect();
        visible.clear();
      } else {
        targets.forEach((el) => {
          draw(el);
          io.observe(el);
        });
      }
    };
    start();
    still.addEventListener("change", start);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      still.removeEventListener("change", start);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [pathname]);
  return null;
}
