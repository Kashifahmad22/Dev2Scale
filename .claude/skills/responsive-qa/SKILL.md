---
name: responsive-qa
description: Mobile-first responsive and interaction QA for the Dev2Scale site at 320–1920px (320, 375, 390, 430, 768, 1024, 1280, 1440, 1600, 1920) — layout, overflow, navigation, touch targets, forms, keyboard and cross-browser checks, including how to capture screenshots headlessly on this machine. Use after any UI change and before reporting work as done.
---

# Responsive QA

## When to use
After building or changing any page/section, before a commit that touches UI, and in the
final QA phase.

## Breakpoints to test
320 (smallest phones, zoomed views) · 375 (small phone) · 390 (iPhone 12–15) · 430 (large
phone) · 768 (tablet portrait) · 1024 (laptop / tablet landscape) · 1280 (small laptop) ·
1440 (desktop) · 1600 · 1920 (wide). Tailwind: `sm 640`,
`md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.

Common 320px overflow causes found here: a `truncate` flex child without `min-w-0`
(`FrameBar` URL), and grid items at the default `min-width: auto` inside an implicit
single-column grid (`JourneyStrip`). Fix the item (`min-w-0`), never `overflow-x: hidden` on
the page.

## How to capture (Windows, no extra deps)
```bash
npm run build && npm run start   # port 3000
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu \
  --hide-scrollbars --window-size=390,2400 --screenshot=out.png http://localhost:3000/
```
For overflow and console checks, `scripts/qa` style puppeteer-core against the installed
Chrome can be run from a scratch directory (do not add it to package.json).
Overflow test in DevTools console:
`[...document.querySelectorAll('*')].filter(e=>e.scrollWidth>document.documentElement.clientWidth)`

## Checklist per page
Layout
- [ ] No horizontal scroll at any width (check `document.documentElement.scrollWidth`).
- [ ] Hero headline fits without awkward single-word lines; no clipped text.
- [ ] Grids collapse deliberately (reordered for mobile where the visual matters less).
- [ ] Images/mock UIs scale; no fixed widths > viewport.
Navigation
- [ ] Mobile menu opens/closes, closes on route change and Escape, locks body scroll,
      focus moves into the menu, toggle has `aria-expanded`.
- [ ] Sticky header doesn't cover anchored headings (`scroll-mt`).
Touch & forms
- [ ] Tap targets ≥ 44×44px; adjacent links have spacing.
- [ ] Inputs ≥ 16px font on mobile (prevents iOS zoom); correct `type`/`inputMode`/
      `autoComplete`.
- [ ] Error messages visible without scrolling past the field.
Keyboard & a11y
- [ ] Tab order logical; visible focus ring everywhere; no keyboard traps.
- [ ] Tabs/accordions operable with keyboard; `aria-*` states update.
- [ ] Reduced-motion: animations off, content visible.
Cross-browser
- [ ] Chrome + Edge (Chromium) locally; Safari risks: `backdrop-filter` prefix,
      `100vh` on iOS (use `svh`/`dvh`), `gap` in flex (fine ≥ Safari 14.1).

## Reporting
Record widths tested, pages, issues found and fixed in `DEV2SCALE_FINAL_QA_REPORT.md`.

## Touch rules
- Every link or control needs a 44px hit area on touch screens. Buttons use `min-h-11`; small inline
  links use the `.tap` class (globals.css), which adds the area without moving the layout.
- Form fields stay at 16px or larger below `sm`, or iPhones zoom the page on focus.
- Also check landscape phones (844×390) and small phones (320×568).
