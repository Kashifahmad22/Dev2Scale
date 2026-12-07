# Dev2Scale — UI/UX changelog

## Round 2: shorter landing page, polished Recognise/Envision, compact mobile footer

The request: Recognise took too much page length, Envision needed polish, the landing page
should be as short as possible without repeated animation, and the mobile footer filled the
whole screen (target ≤ 60–70%).

| File | Change |
| --- | --- |
| `home/Gaps.tsx` | Six gaps as compact quote cards. **Desktop:** heading + journey map on the left, 2×3 card grid on the right. **Phones:** a snap swipe row (next card peeks) with position buttons. Hovering or swiping to a card drives `JourneyLine mode="inspect"`, so a customer drops through that gap. Columns are `min-w-0` so the swipe row can't widen the page |
| `home/ConversionMachine.tsx` | **No more pinned scroll (was 360vh).** A narrated player in one screen: plays once while in view, ~4s per station; per-station progress bars, a whole-journey brand-gradient rail, a spring `layoutId` highlight sliding between stations, a 3D-tilt station transition, gaps closing on the journey line, then "All six gaps closed" + Replay. Pauses on mouse hover, on picking a station, and on the pause button. Reduced motion: no autoplay; the button steps forward. Same layout at all widths (5 compact tabs on phones) |
| `visuals/JourneyLine.tsx` | First and last labels stay inside the card in `compact` mode |
| `layout/Footer.tsx` | Below 1024px: logo + social icons on one row, collapsible Services/Company groups (native `<details>`), contact as pills, one-line © + legal. Statement hidden under 360px. Desktop unchanged |
| motion-system skill, design system, `CLAUDE.md` | New verb **Play**; Scrub not on the homepage; player rules (pause control, mouse-only hover pause); height budgets in QA |

| Measure | Before | After |
| --- | --- | --- |
| Recognise, 390 / 1440 | 2.86 / 2.12 screens | **1.05 / 0.97** |
| Envision, 390 / 1440 | 3.30 / 4.12 screens | **1.33 / 1.30** |
| Homepage total, 390 / 1440 | 26.9 / 19.7 screens | **22.5 / 15.7** |
| Footer: 375×667, 390×844, 430×932, 768×1024 | 121% at 390×844 | **70%, 55%, 50%, 39%** (320×568: 89%) |

Verified on an isolated build:
- typecheck, lint and build pass;
- 0 overflow in 180 page-widths;
- axe unchanged (only the two known P3s);
- the player was tested by time at 390 and 1440 (advances, pause holds, finishes, Replay; no autoplay under reduced motion);
- keyboard, reduced motion and the menus pass.

---

# Round 1: premium refinement pass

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
