# Dev2Scale — Manual Device QA Checklist

For whoever tests the site on real hardware before launch. Automated checks
(Chrome, Edge, Firefox; see `DEV2SCALE_FINAL_RELEASE_AUDIT.md`) can't replace these.
Use the production URL (or a preview deploy), not `localhost`. Tick each box. When something
fails, record the device, OS and browser version, the page, and a screenshot.

## Core pages to visit on every device

`/` · `/services` · one service page (`/services/websites`) · `/solutions` · `/work` ·
`/work/gharbeyond` · `/work/patna-fashion` · `/work/ai-receptionist-prototype` · `/pricing` ·
`/contact`

## 1. Android — Chrome (a mid-range phone if possible)

- [ ] **Speed:** the homepage hero headline appears quickly on mobile data, with no blank screen longer than about 3 s.
- [ ] **Scrolling:** no sideways scroll on any core page. Drag left and right on the page body.
- [ ] **Mobile menu:**
  - [ ] It opens and closes, the page behind it doesn't scroll, and every link works.
  - [ ] The Android back button closes the page normally, without trapping you in the menu.
- [ ] **Homepage lists:** the "where customers slip away" list and the "connected journey" list show as stacked cards (no pinned scenes on phones).
- [ ] **Case studies:** Ghar Beyond screenshots are sharp. The Patna Fashion creatives show "Phone number redacted" over the phone numbers.
- [ ] **Prototype replay:** tapping its four steps switches the transcript and panel.
- [ ] **Contact form:**
  - [ ] Tap "Talk about your marketing" on the Patna page. The contact form's "Kind of help" shows **Performance marketing**.
  - [ ] If delivery is configured, the keyboard doesn't cover the field being typed in.
- [ ] **Outside links:** WhatsApp opens the WhatsApp app with the prefilled message, the phone number opens the dialler, and email opens the mail app.
- [ ] **Footer socials:** Instagram, Facebook and LinkedIn open the right profiles (Facebook page "Dev2Scale").
- [ ] **Sharing:** share the homepage link in WhatsApp. The preview shows the dark dev2scale card.

## 2. iPhone — Safari (untested so far; highest priority)

- [ ] **Everything in the Android list**, using Safari.
- [ ] **Header:** the sticky header and the top progress bar stay in place while scrolling, including when the address bar collapses.
- [ ] **Overlap:** the hero headline and buttons are not hidden behind the notch or the dynamic island.
- [ ] **Menu scrolling:** with the mobile menu open, the page underneath doesn't scroll (iOS rubber-banding).
- [ ] **Contact form:** fields don't zoom the page when tapped (text should be ≥16px), and the select pickers work.
- [ ] **Logo and favicon:** the logo mark's gradients render (orange to blue). The favicon shows in tabs and bookmarks.
- [ ] **Rotation:** rotate to landscape on the homepage and a case study. No sideways overflow, and the header doesn't cover content.

## 3. Desktop Chrome (1366–1920 wide)

- [ ] **Homepage chapter index (left edge, ≥1280 wide):**
  - [ ] It changes to dark styling over dark sections and light styling over light ones.
  - [ ] The gradient progress fills as you scroll, and clicking a dot jumps to that chapter.
- [ ] **"Where customers slip away":** it pins while you scroll through six gaps, the progress bar under it advances, and "Skip to the fix" jumps to the next section.
- [ ] **"Connected journey":**
  - [ ] Clicking a stage name (Attract … Close) jumps to that stage.
  - [ ] "Skip ahead" goes to the services section.
- [ ] **Ghar Beyond:** the browser frame stays put while the five screens change as you scroll.
- [ ] **Hovers:** footer social icons fill with the orange-to-blue gradient, and the white buttons on dark sections get a warm glow.
- [ ] **Console:** DevTools shows no red errors on the core pages.

## 4. Desktop Firefox

Automated checks passed (Firefox 161). Do a quick human pass:
- [ ] Sticky scenes pin and release cleanly, without jitter.
- [ ] The logo gradient and the chapter-index gradient render.
- [ ] Fonts load (headings in Bricolage Grotesque, the wordmark in Montserrat), with no fallback flash lasting more than a moment.

## 5. Desktop Safari (if a Mac is available — untested so far)

- [ ] Everything in the Desktop Chrome list.
- [ ] The frosted header and chapter index (`backdrop-blur`) render, not as solid grey boxes.
- [ ] Smooth-scroll jumps (chapter index, stage buttons, skip links) land at the right place.

## 6. Keyboard only (any desktop browser, no mouse)

- [ ] **Skip link:** the first Tab shows "Skip to content", and Enter moves to the main content.
- [ ] **Focus ring:** every focused item has a visible ring, on light and dark sections alike.
- [ ] **Navigation menus:**
  - [ ] Services: Enter opens it, Tab moves through it, Escape closes it.
  - [ ] Mobile menu (narrow window): Escape closes it and focus returns to the menu button.
- [ ] **Chapter index:** Tab to a dot and its label appears; Enter jumps to the chapter.
- [ ] **Connected-journey stages:** Tab moves between them, Enter jumps, focus stays on the button, and there is no trap.
- [ ] **Prototype replay:** arrow keys, Home and End move between the four steps.
- [ ] **FAQ accordions:** they open and close with Enter and Space.
- [ ] **Contact form (once delivery is enabled):**
  - [ ] Submit with everything empty. Each field's error is shown and announced, and you can reach and fix the fields by Tab.

## 7. Screen readers (untested so far)

**NVDA + Firefox or Chrome (Windows):**
- [ ] The headings list (H key / Insert+F7) shows one H1 per page and a logical order.
- [ ] The chapter index is announced as "Page chapters, navigation", with the current chapter marked "current step".
- [ ] Stage buttons are announced with their stage name and "current step" when active.
- [ ] Pinned-scene content (all six gaps, all five stages) can be read without scrolling animations.
- [ ] Images: case-study screenshots have descriptive alt text, and decorative visuals are skipped.

**VoiceOver + Safari (macOS/iOS):**
- [ ] The rotor's headings and landmarks lists make sense.
- [ ] Social links say "Dev2Scale on Instagram (opens in a new tab)" and so on.
- [ ] Form fields read their label, plus "required" where marked.

**TalkBack + Chrome (Android):**
- [ ] Swiping through the mobile menu and the stacked homepage lists reaches every item.

## 8. Reduced motion

Turn on reduced motion:
- **Windows:** Settings → Accessibility → Visual effects → Animation effects **off**.
- **macOS / iOS:** Accessibility → Motion / Display → **Reduce motion**.
- **Android:** Accessibility → **Remove animations**.

Then check:
- [ ] The homepage shows stacked lists instead of pinned scroll scenes, with nothing blank or half-faded.
- [ ] No looping animation runs: the hero journey dots and the illustrations hold still.
- [ ] The top reading-progress bar is hidden.
- [ ] Chapter index jumps and "Skip" links still work, jumping instantly instead of smooth-scrolling.
- [ ] The prototype replay and the demos still switch steps when clicked.
