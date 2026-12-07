# Dev2Scale — UI/UX changelog (premium refinement pass)

Why: `DEV2SCALE_UI_UX_AUDIT.md`. Rules: `DEV2SCALE_DESIGN_SYSTEM.md`. Not committed, pushed or
deployed. No dependencies added. No copy, prices, claims or metadata changed.

## Motion: from default to deliberate

| File | Change | Why |
| --- | --- | --- |
| `src/components/ui/Reveal.tsx` | `Reveal` / `RevealGroup` / `RevealItem` render **static by default**; new `enter` prop opts in (the group passes it to its items via context) | ≈70 identical fade-and-rise entrances across 20 files, including every section heading. Same API, so no caller broke |
| `src/components/sections/ProcessSteps.tsx` | home track opts in with `<RevealGroup enter>`; ghost numerals → `text-ink-muted`, `aria-hidden` | the one homepage entrance where order is the content; numerals were 1.36:1 |
| `src/components/sections/home/Gaps.tsx` | **rebuilt as a still, editorial section**: removed the 300vh pinned scene, step counter, `AnimatePresence` swap, skip link and stacked fallback. Now a static `JourneyLine` map (all six gaps open) and six numbered rows: gap and route · the quote in large display type · the title and cost. Server component (no `"use client"`) | Recognise copied Envision's mechanism. Now one is observational, the other progressive. Removes ≈300vh of pinned scroll. Copy unchanged (`journeyGaps`) |
| `src/components/layout/PageHero.tsx` | text column (with h1) no longer fades; aside fades only under `motion-safe:` | 15 inner routes; perceived LCP, and the brief's "don't animate every heading" |
| `src/app/work/{gharbeyond,patna-fashion,ai-receptionist-prototype}/page.tsx` | same rule: hero text static, visual column `motion-safe:animate-fade-up` | consistency with `PageHero` |

Kept on purpose:
- the hero JourneyLine flow and line-rise;
- ConversionMachine (the single pinned scene, with TextReveal);
- tabs, demos, accordion and GapPicker;
- Spotlight and button hover;
- the illustration loops.

## Layout and rhythm

| File | Change | Why |
| --- | --- | --- |
| `src/components/sections/home/Credibility.tsx` | `pt-16 lg:pt-[calc(10rem+5.5rem)]` → `py-section` | ≈248px dead gap left over from a removed hero overlap |
| `src/components/sections/home/ProofChapter.tsx` | `Section tone="canvas"` → `"paper"`; the closing "gap after the ad" panel `bg-paper` → `bg-card` + `border-line` | Chapters and Proof were both canvas; the panel would have vanished on paper |

## Responsive (320px)

| File | Change |
| --- | --- |
| `src/components/ui/DeviceFrame.tsx` | `BrowserFrame` URL: `min-w-0` so `truncate` works; dots and spacer `flex-none`; spacer hidden below 360px |
| `src/components/sections/work/JourneyStrip.tsx` | items `min-w-0`; labels 8px with no tracking below 360px |

Result: 0 overflow across 18 routes × 10 widths. Before, `/` overflowed by 49px and `/work`
by 37px at 320px.

## Accessibility

| File | Change |
| --- | --- |
| `ServicePage.tsx` | step numerals `text-ink/15` → `text-ink-muted` |
| `ServiceHeroVisual.tsx`, `ServiceScope.tsx`, `about/page.tsx`, `process/page.tsx` | "Illustration · …" captions `text-ink-muted/80` → `text-ink-muted` (dark: `/45` → `/55`) |

## Documentation and skills (updated in place, no new skills)

| File | Change |
| --- | --- |
| `CLAUDE.md` | homepage motif described as "mapped (still) in `home/Gaps`"; motion is opt-in with one verb per section; Definition of done widths are now 320–1920 (10 widths) |
| `.claude/skills/motion-system/SKILL.md` | kit table updated (ConversionMachine is the only pinned scene; `Reveal` static by default); new **Vocabulary** section (Flow / Scrub / Switch / Enter / Respond); "one pinned scene per page"; QA note that axe skips content stuck at `opacity: 0` |
| `.claude/skills/premium-agency-design/SKILL.md` | Motion: still by default; entrance is opt-in, for sequences only |
| `.claude/skills/responsive-qa/SKILL.md` | 10 breakpoints; the two 320px overflow causes and the correct fix |
| `DEV2SCALE_UI_UX_AUDIT.md`, `DEV2SCALE_DESIGN_SYSTEM.md`, this file | new |

Note: `DEV2SCALE_STORYBOARD.md` still describes Recognise as "inspected gap by gap". The
design system's homepage map supersedes it for the Recognise chapter.

## Verification (isolated production build, `.next-qa` on :3100)

| Check | Result |
| --- | --- |
| `npm run typecheck` / `npm run lint` / `npm run build` | pass / pass / pass (24 pages) |
| Overflow and clipped text, 18 routes × 320, 375, 390, 430, 768, 1024, 1280, 1440, 1600, 1920 | **0 issues in 180 page-widths**, 0 console or network errors |
| axe (WCAG 2.2 AA + best practice), 18 routes | 16 clean; `/solutions` and `/services/automation` keep the known P3 (dimmed pending rows inside `aria-hidden` illustrations) |
| Keyboard | skip link, StoryRail (Enter jumps, `aria-current` updates), machine stage buttons (focus kept), Skip ahead, mobile menu (Escape returns focus), services menu: all pass; Gaps has no focusable traps |
| Reduced motion (390, 1440) | no pinned scene, 0 infinite animations, 0 invisible text after a full scroll, 0 console warnings |
| Home LCP (mobile, throttled) | element is the static hero intro; ≈2.3s warm / 4.2s cold, in line with the previous baseline |
