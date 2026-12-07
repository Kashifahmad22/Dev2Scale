# Dev2Scale — Commit Plan

**Nothing has been staged, committed or pushed.** This is a proposal only; it waits for your approval.

## Read this first

- **Nothing since `0227439 fix3` has been committed.** The whole redesign (brand, homepage
  story, case studies, Facebook, motion, this audit) is uncommitted: **258** status entries (45 deleted, 36 modified,
  177 untracked files including this audit's 3 reports, counting untracked folders file by file).
- So this audit's fixes **can't be split into their own `fix:` commits.** Most of the files they
  touch (for example `ContactForm.tsx`, `Gaps.tsx`, `ConversionMachine.tsx`, `seo.ts`) have never been
  committed, so their first commit has to contain the whole file. The plan below groups the work by
  feature area instead. The audit's fixes are listed per group so you can see where each one sits.
- **The index is not empty.** It already holds **45 staged deletions** (the files in group 1).
  They were staged before this audit; nothing in this audit ran `git add` or `git rm`. Any
  `git commit` will include them, so group 1 is planned as the first commit. Check them with
  `git diff --cached --name-status`. `src/components/sections/FinalCTA.tsx` is staged as deleted
  (the old version), and a new file with the same name exists in the working tree (group 5).
- **No unrelated user modifications were found.** Every change traces back to the Dev2Scale
  work in this project. Please check for any file you edited by hand outside these sessions
  before committing.
- **Don't commit (recommended):** the 55 QA screenshot and research capture files under `docs/`
  (group X). `docs/design-research/polarein-captures/*` are screenshots of a third-party website.
  Keep them local, or add `docs/design-overhaul/`, `docs/visual-refinement/` and
  `docs/design-research/` to `.gitignore`.
- **No secrets** are in any listed file. There is no `.env` or `.env.local`, and `.env.example` holds names only.
- **Line endings:** git warns "LF will be replaced by CRLF" for many files. That's harmless, but you
  may want a `.gitattributes` (`* text=auto eol=lf`) before the first commit.

## Suggested sequence

Run each group with `git add <files>` and then `git commit -m "<message>"`. Order matters only
so that every commit builds: 1 → 8 as listed. For a single reviewable commit instead, use
`feat: rebuild Dev2Scale site — brand, story, case studies, release audit` with every file from
groups 1–8.

## 1. `chore: remove legacy sections, UI components and tool logos`

Old homepage sections, unused UI primitives and the `public/logos/*` tool-logo wall (removed under the no-fake-partners rule). Deletions only.

<details><summary>45 files</summary>

```
del  public/logos/calendly.svg
del  public/logos/gmail.svg
del  public/logos/googlesheets.svg
del  public/logos/hubspot.svg
del  public/logos/logo.svg
del  public/logos/notion.svg
del  public/logos/openai.svg
del  public/logos/slack.svg
del  public/logos/stripe.svg
del  public/logos/twilio.svg
del  public/logos/whatsapp.svg
del  src/components/sections/AgencyHero.tsx
del  src/components/sections/ConsultationForm.tsx
del  src/components/sections/DemoFlow.tsx
del  src/components/sections/ExampleOutcomes.tsx
del  src/components/sections/FAQ.tsx
del  src/components/sections/FinalCTA.tsx
del  src/components/sections/Founder.tsx
del  src/components/sections/Hero.tsx
del  src/components/sections/HeroDiagram.tsx
del  src/components/sections/HowItWorks.tsx
del  src/components/sections/Integrations.tsx
del  src/components/sections/LoomDemos.tsx
del  src/components/sections/Offers.tsx
del  src/components/sections/Problem.tsx
del  src/components/sections/Reliability.tsx
del  src/components/sections/Solutions.tsx
del  src/components/sections/SystemDemos.tsx
del  src/components/sections/Testimonials.tsx
del  src/components/sections/TrustBar.tsx
del  src/components/sections/WhatsAppChat.tsx
del  src/components/sections/WhyDev2Scale.tsx
del  src/components/ui/AnimatedCounter.tsx
del  src/components/ui/AnimatedText.tsx
del  src/components/ui/Badge.tsx
del  src/components/ui/Card.tsx
del  src/components/ui/CaseStudyCard.tsx
del  src/components/ui/ClientLogoGrid.tsx
del  src/components/ui/CtaPanel.tsx
del  src/components/ui/MediaFrame.tsx
del  src/components/ui/PillarCard.tsx
del  src/components/ui/PricingNotes.tsx
del  src/components/ui/ProcessTimeline.tsx
del  src/components/ui/ResultMetric.tsx
del  src/components/ui/TrustPanel.tsx
```
</details>

## 2. `chore: add project guidance, skills and config`

CLAUDE.md, the `.claude/skills/*` playbooks, `.env.example`, `.gitignore` (adds `.next-qa`), README and config.

<details><summary>16 files</summary>

```
add  .claude/skills/agency-copywriting/SKILL.md
add  .claude/skills/case-study-integrity/SKILL.md
add  .claude/skills/conversion-optimization/SKILL.md
add  .claude/skills/dev2scale-brand/SKILL.md
add  .claude/skills/frontend-engineering/SKILL.md
add  .claude/skills/motion-system/SKILL.md
add  .claude/skills/performance-optimization/SKILL.md
add  .claude/skills/premium-agency-design/SKILL.md
add  .claude/skills/production-readiness/SKILL.md
add  .claude/skills/responsive-qa/SKILL.md
add  .claude/skills/seo-specialist/SKILL.md
add  .env.example
mod  .gitignore
add  CLAUDE.md
mod  README.md
mod  next.config.mjs
mod  package.json
```
</details>

## 3. `feat: brand system, logo and motion kit`

Logo-matched tokens (Tailwind + CSS variables), new vector logo + favicon + OG image, Montserrat wordmark font, UI primitives (including the contrast fixes in SectionHeading and the unique-id Logo fix), motion kit and reduced-motion hook.

<details><summary>29 files</summary>

```
mod  src/app/globals.css
add  src/app/icon.svg
mod  src/app/layout.tsx
add  src/app/opengraph-image.tsx
add  src/components/motion/CountUp.tsx
add  src/components/motion/Marquee.tsx
add  src/components/motion/Parallax.tsx
add  src/components/motion/ScrollProgress.tsx
add  src/components/motion/Spotlight.tsx
add  src/components/motion/StoryRail.tsx
add  src/components/motion/TextReveal.tsx
add  src/components/ui/Accordion.tsx
add  src/components/ui/Breadcrumbs.tsx
mod  src/components/ui/Button.tsx
add  src/components/ui/CaseStudyFeature.tsx
add  src/components/ui/Container.tsx
add  src/components/ui/DeviceFrame.tsx
add  src/components/ui/JsonLd.tsx
mod  src/components/ui/Logo.tsx
mod  src/components/ui/PricingCard.tsx
add  src/components/ui/ProjectShowcase.tsx
mod  src/components/ui/Reveal.tsx
mod  src/components/ui/Section.tsx
mod  src/components/ui/SectionHeading.tsx
mod  src/lib/animations.ts
add  src/lib/pillars.ts
add  src/lib/useSafeReducedMotion.ts
mod  src/lib/utils.ts
mod  tailwind.config.ts
```
</details>

## 4. `feat: routes, layout, content and SEO`

All page routes, navbar/footer (Facebook added; social links announce a new tab), site config with social profiles, content files, metadata builder (OG/Twitter image on every route), JSON-LD, sitemap, robots, 404 and error pages.

<details><summary>26 files</summary>

```
mod  src/app/about/page.tsx
mod  src/app/contact/page.tsx
add  src/app/error.tsx
add  src/app/not-found.tsx
mod  src/app/pricing/page.tsx
mod  src/app/privacy/page.tsx
mod  src/app/process/page.tsx
mod  src/app/robots.ts
mod  src/app/services/ai-systems/page.tsx
mod  src/app/services/automation/page.tsx
mod  src/app/services/ecommerce/page.tsx
mod  src/app/services/page.tsx
mod  src/app/services/performance-marketing/page.tsx
mod  src/app/services/websites/page.tsx
mod  src/app/sitemap.ts
add  src/app/solutions/page.tsx
mod  src/app/terms/page.tsx
mod  src/components/layout/Footer.tsx
mod  src/components/layout/LegalShell.tsx
mod  src/components/layout/Navbar.tsx
add  src/components/layout/PageHero.tsx
mod  src/config/site.ts
mod  src/content/agency.ts
add  src/content/services.ts
add  src/lib/schema.ts
add  src/lib/seo.ts
```
</details>

## 5. `feat: homepage story, sections and product visuals`

Homepage composition and every section/visual: hero (static LCP intro), Gaps and Connected Journey scroll scenes (shorter, skip links, clickable stages, static under reduced motion), demos, process, pricing, FAQ, final CTA, illustration contrast fixes.

<details><summary>39 files</summary>

```
mod  src/app/page.tsx
add  src/components/sections/FAQSection.tsx
add  src/components/sections/FinalCTA.tsx
add  src/components/sections/FounderNote.tsx
add  src/components/sections/Industries.tsx
add  src/components/sections/LoomWalkthrough.tsx
add  src/components/sections/PricingOverview.tsx
add  src/components/sections/ProcessSteps.tsx
add  src/components/sections/ServicePage.tsx
add  src/components/sections/ServicesIndex.tsx
add  src/components/sections/demos/CrmDemo.tsx
add  src/components/sections/demos/DemoFrame.tsx
add  src/components/sections/demos/FollowUpDemo.tsx
add  src/components/sections/demos/InteractiveDemos.tsx
add  src/components/sections/demos/ReceptionistDemo.tsx
add  src/components/sections/demos/WhatsAppDemo.tsx
add  src/components/sections/home/ArtefactSwitcher.tsx
add  src/components/sections/home/Chapters.tsx
add  src/components/sections/home/ConversionMachine.tsx
add  src/components/sections/home/Credibility.tsx
add  src/components/sections/home/GapPicker.tsx
add  src/components/sections/home/Gaps.tsx
add  src/components/sections/home/Hero.tsx
add  src/components/sections/home/Pillars.tsx
add  src/components/sections/home/ProofChapter.tsx
add  src/components/sections/services/ServiceHeroVisual.tsx
add  src/components/sections/services/ServiceScope.tsx
add  src/components/visuals/CallConsole.tsx
add  src/components/visuals/CampaignBoard.tsx
add  src/components/visuals/ConnectedParts.tsx
add  src/components/visuals/EnquiryJourney.tsx
add  src/components/visuals/JourneyLine.tsx
add  src/components/visuals/ProjectTracker.tsx
add  src/components/visuals/StoreMock.tsx
add  src/components/visuals/WebsiteMock.tsx
add  src/components/visuals/WorkflowCanvas.tsx
add  src/content/demos.ts
add  src/content/home.ts
add  src/content/journey.ts
```
</details>

## 6. `feat: contact API and enquiry journey`

`/api/contact` with validation, honeypot, rate limit and honest `not_configured` state; delivery helpers; context prefill (never overwrites a visitor's own choice) and the contact form.

<details><summary>5 files</summary>

```
add  src/app/api/contact/route.ts
add  src/components/sections/ContactForm.tsx
add  src/lib/contact-delivery.ts
add  src/lib/enquiry.ts
add  src/lib/prefill.ts
```
</details>

## 7. `feat: case studies and work portfolio`

/work, Ghar Beyond, Patna Fashion and the AI receptionist prototype, their components (walkthrough without opacity fade, call replay, journey strip), portfolio and permission-gated testimonial data, and the redacted evidence images.

<details><summary>24 files</summary>

```
add  public/images/work/gharbeyond/destinations-desktop.webp
add  public/images/work/gharbeyond/home-desktop.webp
add  public/images/work/gharbeyond/home-mobile.webp
add  public/images/work/gharbeyond/package-detail-desktop.webp
add  public/images/work/gharbeyond/package-itinerary-desktop.webp
add  public/images/work/gharbeyond/packages-desktop.webp
add  public/images/work/gharbeyond/packages-mobile.webp
add  public/images/work/gharbeyond/planner-desktop.webp
add  public/images/work/gharbeyond/planner-mobile.webp
add  public/images/work/patna-fashion/ad-preview-placements.webp
add  public/images/work/patna-fashion/ads-manager-ads.webp
add  public/images/work/patna-fashion/ads-manager-campaigns.webp
add  public/images/work/patna-fashion/creative-buy-2-get-1.webp
add  public/images/work/patna-fashion/creative-wedding-season.webp
add  src/app/work/ai-receptionist-prototype/page.tsx
add  src/app/work/gharbeyond/page.tsx
mod  src/app/work/page.tsx
add  src/app/work/patna-fashion/page.tsx
add  src/components/sections/ClientFeedback.tsx
add  src/components/sections/work/CallReplay.tsx
add  src/components/sections/work/JourneyStrip.tsx
add  src/components/sections/work/ScreenWalkthrough.tsx
add  src/content/testimonials.ts
add  src/content/work.ts
```
</details>

## 8. `docs: audit, evidence and release-readiness reports`

Planning, evidence and QA reports, the client feedback request, and this audit's three documents.

<details><summary>18 files</summary>

```
add  DEV2SCALE_ASSET_REQUIREMENTS.md
add  DEV2SCALE_CASE_STUDY_CONTENT.md
add  DEV2SCALE_COMMIT_PLAN.md
add  DEV2SCALE_CONVERSION_MAP.md
add  DEV2SCALE_DESIGN_DIRECTION.md
add  DEV2SCALE_EVIDENCE_INVENTORY.md
add  DEV2SCALE_FINAL_QA_REPORT.md
add  DEV2SCALE_FINAL_RELEASE_AUDIT.md
add  DEV2SCALE_IMPLEMENTATION_PLAN.md
add  DEV2SCALE_KEEP_IMPROVE_REBUILD.md
add  DEV2SCALE_MANUAL_DEVICE_QA.md
add  DEV2SCALE_PROOF_CONVERSION_REPORT.md
add  DEV2SCALE_STORYBOARD.md
add  DEV2SCALE_STORY_CONVERSION_QA.md
add  DEV2SCALE_VISUAL_AUDIT.md
add  DEV2SCALE_VISUAL_REFINEMENT_REPORT.md
add  DEV2SCALE_WEBSITE_AUDIT.md
add  docs/client-feedback-request.md
```
</details>

## X. Keep out of git (recommended)

55 files: QA screenshots (`docs/design-overhaul/`, `docs/visual-refinement/`) and design research (`docs/design-research/`, including third-party captures).

<details><summary>55 files</summary>

```
docs/design-overhaul/about-aside-390.png
docs/design-overhaul/about-hero-1440.png
docs/design-overhaul/ai-systems-hero-1440.png
docs/design-overhaul/automation-hero-1440.png
docs/design-overhaul/ecommerce-hero-1440.png
docs/design-overhaul/home-automate-grow-1440.png
docs/design-overhaul/home-closing-cta-1440.png
docs/design-overhaul/home-credibility-build-1440.png
docs/design-overhaul/home-hero-1440.png
docs/design-overhaul/home-hero-390.png
docs/design-overhaul/home-hero-768.png
docs/design-overhaul/home-work-process-1440.png
docs/design-overhaul/performance-hero-1440.png
docs/design-overhaul/process-hero-1440.png
docs/design-overhaul/websites-hero-1440.png
docs/design-research/POLAREIN_MOTION_STUDY.md
docs/design-research/polarein-captures/burst-06.png
docs/design-research/polarein-captures/intro-01.png
docs/design-research/polarein-captures/mobile-01.png
docs/design-research/polarein-captures/scroll-01.png
docs/design-research/polarein-captures/scroll-02.png
docs/design-research/polarein-captures/scroll-04.png
docs/design-research/polarein-captures/scroll-08.png
docs/design-research/polarein-captures/scroll-10.png
docs/design-research/polarein-captures/scroll-18.png
docs/visual-refinement/after/about-1440-00.png
docs/visual-refinement/after/home-1440-00.png
docs/visual-refinement/after/home-1440-01.png
docs/visual-refinement/after/home-1440-02.png
docs/visual-refinement/after/home-1440-03.png
docs/visual-refinement/after/home-390-00.png
docs/visual-refinement/after/home-390-02.png
docs/visual-refinement/after/home-768-00.png
docs/visual-refinement/after/pricing-1440-00.png
docs/visual-refinement/after/process-1440-00.png
docs/visual-refinement/after/services_ai-systems-1440-00.png
docs/visual-refinement/after/services_automation-1440-00.png
docs/visual-refinement/after/services_automation-1440-01.png
docs/visual-refinement/after/services_ecommerce-1440-00.png
docs/visual-refinement/after/services_performance-marketing-1440-00.png
docs/visual-refinement/after/services_websites-1440-00.png
docs/visual-refinement/after/work-1440-00.png
docs/visual-refinement/before/about-1440-00.png
docs/visual-refinement/before/home-1440-00.png
docs/visual-refinement/before/home-1440-01.png
docs/visual-refinement/before/home-1440-02.png
docs/visual-refinement/before/home-1440-03.png
docs/visual-refinement/before/home-390-00.png
docs/visual-refinement/before/home-390-02.png
docs/visual-refinement/before/pricing-1440-00.png
docs/visual-refinement/before/process-1440-00.png
docs/visual-refinement/before/services_automation-1440-00.png
docs/visual-refinement/before/services_performance-marketing-1440-00.png
docs/visual-refinement/before/services_websites-1440-00.png
docs/visual-refinement/before/work-1440-00.png
```
</details>

## Where this audit's fixes sit

| Fix | Group |
| --- | --- |
| Contrast: `SectionHeading`; unique gradient ids: `Logo` | 3 |
| OG/Twitter image on every route: `lib/seo.ts`; social link names: `layout/Footer.tsx` | 4 |
| LCP: `home/Hero.tsx`; reduced motion + contrast: `home/Gaps.tsx`, `home/ConversionMachine.tsx`; contrast: `demos/InteractiveDemos.tsx`, `visuals/JourneyLine.tsx`, `visuals/EnquiryJourney.tsx`, `visuals/WorkflowCanvas.tsx`, `visuals/CallConsole.tsx` | 5 |
| Prefill guard + heading level: `sections/ContactForm.tsx` | 6 |
| Contrast: `work/JourneyStrip.tsx`, `work/ScreenWalkthrough.tsx`, `work/CallReplay.tsx` | 7 |
| Motion rule update: `.claude/skills/motion-system/SKILL.md` | 2 |
| Reports | 8 |

## Confirmation

- This audit staged nothing (`git add`), committed nothing, pushed nothing and created no branch. The 45 staged deletions that were already there are unchanged.
- Nothing was deployed or published.
- The dev server on port 3000 was not touched. QA ran on a separate build (`.next-qa`, port 3100), which was deleted afterwards. `tsconfig.json` was restored to its pre-build content.
