---
name: frontend-engineering
description: Engineering standards for the Dev2Scale Next.js 14 App Router codebase — server vs client components, component architecture, content/data flow, TypeScript, Tailwind usage, accessibility patterns and how to add pages or sections. Use whenever writing or refactoring code in src/.
---

# Frontend Engineering (Next.js 14 · React 18 · TS · Tailwind)

## When to use
Any code change under `src/`, adding a route, component, API route, or content type.

## Architecture
```
src/app/            routes (server components by default), api/, sitemap, robots, icon, OG
src/components/
  layout/           Navbar, Footer, PageHero, LegalShell — page chrome
  ui/               primitives: Button, Container, Section, SectionHeading, Reveal,
                    Accordion, JsonLd, Logo, DeviceFrame …
  story/            slots that render nothing when their data is empty
  sections/         composed sections (home/, demos/, ContactForm, FinalCTA …)
src/data/        typed copy & data (agency, home, services, demos) — no JSX
src/config/site.ts  identity, contact channels, nav, footer
src/lib/            seo.ts, schema.ts, contact.ts, utils.ts
```

## Rules
1. **Check before creating.** Search `components/ui` and `components/sections` first. Extend a
   primitive with a prop before writing a near-duplicate.
2. **Server first.** Only add `"use client"` for state, effects, or browser APIs. Keep client islands small; pass plain data down.
3. **Content lives in `src/data`.** Components receive data via props or import typed
   content. No business facts hard-coded in JSX.
4. **Links:** internal → `next/link` (Button does this automatically for `/` and `#`
   hrefs); external → `target="_blank" rel="noopener noreferrer"`.
5. **Types:** strict mode, no `any`, export interfaces next to content. Use `as const` +
   `satisfies` for literal data.
6. **Styling:** Tailwind tokens only (`bg-canvas`, `text-ink`, `border-line`, `text-accent`…).
   No raw hex in components except inside illustrative mock UIs. Compose with `cn()`.
7. **Motion:** CSS only, see the motion-system skill; honour reduced motion with
   `motion-safe:` or `useSafeReducedMotion()`. Animate `opacity`/`transform` only.
8. **Accessibility:** semantic landmarks, one `h1` per page, sequential headings, buttons
   for actions/links for navigation, `aria-expanded`/`aria-controls` on disclosures,
   visible focus (`focus-visible:ring`), labels on every input, `alt` on images
   (empty for decorative), `aria-hidden` on decorative SVG.
9. **No new dependencies** without a written reason in the implementation plan.
10. **Env vars:** server-only secrets never prefixed `NEXT_PUBLIC_`. Read them in
    `lib/contact.ts` / route handlers only.

## Adding a page
1. Content → `src/data/…`. 2. Route `src/app/<slug>/page.tsx` exporting
`metadata = buildMetadata({...})`. 3. Compose `PageHero` + sections + `FinalCTA`.
4. Add breadcrumb + relevant JSON-LD via `JsonLd` (search engines only: no visible breadcrumb trail, founder decision). 5. Add to `sitemap.ts` and, if
primary, `navLinks`/footer. 6. Run `npm run typecheck && npm run lint && npm run build`.

## Done criteria
- [ ] `npm run typecheck`, `npm run lint`, `npm run build` pass with no new warnings.
- [ ] No unused components/exports introduced.
- [ ] Keyboard-only walkthrough works for new interactive UI.
