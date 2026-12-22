---
name: performance-optimization
description: Core Web Vitals and loading performance for the Dev2Scale Next.js site — server components, client-bundle size, fonts, images, animation cost, third-party embeds and measuring with next build output. Use when adding client components, animations, images, fonts, embeds or dependencies, and before release.
---

# Performance Optimisation

## Targets
LCP < 2.5s on 4G mobile · CLS < 0.1 · INP < 200ms · route First Load JS ≲ 150 kB
(baseline before rebuild: home 142 kB).

## Rules
1. **Server components by default.** Mark the smallest interactive leaf `"use client"`.
   Page files and content stay server-side.
2. **Fonts:** self-hosted with `next/font/local`, `display: "swap"`, latin subset. Inter Tight and the
   wordmark preload; mono and the outlined-word cut do not.
3. **Images:** `next/image` with explicit `width/height` or `fill` + `sizes`; `priority`
   only for the LCP image. SVG for icons/illustrations. No `<img>` without reason.
4. **LCP:** the hero h1 is text — never hide it behind an opacity-0 animation that waits
   for JS. Hero text animates with CSS or starts visible.
5. **Animations:** transform/opacity only; `whileInView` with `once: true`; no layout
   animations on large lists; infinite loops only for small SVG and stop under reduced
   motion; avoid animating `filter`, `box-shadow`, `height` on scroll.
6. **Third parties:** Loom/Calendly embeds load on interaction (click-to-load facade) or
   `loading="lazy"`; never in the hero. No analytics scripts without the user asking.
7. **Heavy libraries** (`three`, `framer-motion`) load on demand after the page, on capable desktops
   only. Phones must never request them.
8. **Dependencies:** none added for things the stack does (classnames, icons, carousels,
   forms). Check `next build` size table after changes.
9. **Lists:** stable keys; memoise only when profiling shows a problem.

## How to measure
- `npm run build` → compare First Load JS per route against the targets.
- Chrome DevTools Lighthouse (mobile) on `npm run start` build, not dev.
- Check for hydration warnings in the console.

## Checklist
- [ ] No route regressed > 10 kB First Load JS without justification.
- [ ] Hero renders meaningful text with JS disabled.
- [ ] No layout shift from fonts (next/font adjusts fallback) or late-loading images.
- [ ] Embeds lazy.
