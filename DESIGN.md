---
name: Hey Markham
description: A city life assistant for Markham residents, with its sources shown. A product of AydenAIT Solutions Inc., on the company's Stage system.
colors:
  accent: "#08687f"
  accent-deep: "#054b5c"
  accent-night: "#4cd3ea"
  accent-night-strong: "#9be9f6"
  accent-mist: "#ecfbfe"
  glow: "#9682ff"
  paper: "#ffffff"
  paper-tint: "#fafafa"
  band: "#f1f2f4"
  rule: "#e2e4e8"
  rule-strong: "#c9cdd3"
  ink-faint: "#60666f"
  ink-muted: "#3f434a"
  ink-body: "#2a2d33"
  ink: "#08090b"
  night-raised: "#18191e"
  night-panel: "#0f1013"
  night: "#08090b"
  done-green: "#047857"
  done-green-fill: "#059669"
  caution-amber: "#b45309"
typography:
  display:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.25rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  body-sm:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
  mono:
    fontFamily: "Geist Mono Variable, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  full: "9999px"
spacing:
  gutter: "24px"
  card: "24px"
  card-lg: "32px"
  header: "64px"
  section: "64px"
  section-lg: "80px"
components:
  key:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  key-night:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-body}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  try-card:
    backgroundColor: "{colors.night}"
    textColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "24px"
  badge:
    backgroundColor: "{colors.accent-mist}"
    textColor: "{colors.accent-deep}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  chat-bubble-resident:
    backgroundColor: "{colors.accent-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  chat-bubble-answer:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  nav-header:
    backgroundColor: "{colors.night}"
    textColor: "{colors.paper}"
    height: "{spacing.header}"
---

# Design System: Hey Markham

## Overview

**One company, one system.** Hey Markham is a product of AydenAIT Solutions Inc., and its site uses the company's visual system, **Stage**, the same as aydenait.com (see `DESIGN.md` in the aydenait-website repo). A visitor moving between the two sites should feel they never left the company: the same night stage at the top and foot of every page, the same type, the same pill keys, the same greys and the same cyan accent. What makes this site Hey Markham is its content, its app icon and its screens, not a separate look.

**Creative North Star: "The Front Counter"** still holds for the content: calm, well lit, one clear next step, and someone who will tell you which counter to go to when it isn't this one. A resident walks up with a question about their pickup day or a parking ticket; the answer comes first, its sources beside it, and the next step is a single key. The people at this counter include Chinese-speaking seniors, busy parents and municipal staff judging whether it can be trusted, so the reading stays plain and open.

**The night stage.** The header, the home hero and the footer sit on the company's near-black night stage in both themes (the `dark` class on those elements pins the night colours inside them). The hero carries the company's soft overhead light (`.stage-light`: a faint white pool from the top centre and a fainter cyan one), and nothing else on the site has a glow. The reading in between follows the theme: white paper by day, near-black by night.

Dark mode is a full theme, not an afterthought. Every surface has a dark pairing, set with Tailwind's `dark:` class, and the saved or system theme is applied before first paint.

This is not a glossy AI startup page. No purple-blue gradients, glowing orbs, sparkle-heavy hero sections or "magic" styling; the only violet is inside the AydenAIT logo. It is also never mistaken for an official City of Markham page.

**Key characteristics:**
- The AydenAIT Stage palette: near-neutral greys (Tailwind's `slate` is remapped to them) and one accent, the company cyan (`primary`).
- Mona Sans for everything readable; headings are the same face, semibold and tight. Geist Mono only for codes and figures.
- Night stage for the header, the home hero and the footer, in both themes.
- Keys are pills: solid ink (white on the night stage), no shadow, no lift.
- Hairline rules and rows carry most content; panels are flat with a 1px rule.
- Sentence-case labels; no uppercase tracked eyebrows.
- The footer signs off with the AydenAIT Solutions lock-up ("A product of"), linking to aydenait.com.
- Rare motion: content is in place when the page loads. A page gets at most one authored moment (the home hero's write-on, About's "You're here" mark), and nothing moves under reduced motion (see Motion).

## Colors

The company's near-neutral greys with one accent, the AydenAIT cyan, and green and amber used only to report a state. Every colour lives in `apps/frontend/tailwind.config.ts`: the accent (`primary`) and grey (`slate`) scales, copied from the company site's tokens (the `index.css` stylesheet in aydenait-website's `src` folder; change them together), the status scales `done` and `caution`, `white` and `glow`.

### Accent
- **Accent** (`primary-600`, `#08687f`; `primary-300`, `#4cd3ea` on night): links, focus, check marks, step numbers, the active nav underline. In dark mode, links step up to `primary-300`/`400` so they stay readable on near-black.
- **Accent Deep** (`primary-700`/`800`): the resident's chat bubble; text on the light accent tint.
- **Accent Mist** (`primary-50`, with `primary-100` one step up): badges, citation chips and the light marks of the two authored moments (About's "You're here" tint and the found source). Bands are neutral, never tinted cyan.
- **Glow** (`glow`, the company's night violet): inside the AydenAIT logo's gradient only (`CompanyWordmark.tsx`).

### Neutral (`slate`, remapped to the company greys)
- **Paper** (`white`) and **Paper Tint** (`slate-50`): page and alternate band.
- **Band** (`slate-100`): the light band (the closing band, the roadmap, the highlighted column in the search comparison).
- **Rule** (`slate-200`) and **Rule Strong** (`slate-300`): 1px borders on cards, rows and section joins; the stronger rule edges fields and rules on a band.
- **Ink** (`slate-950`/`900`): headings, primary text and the key's fill. **Ink Body** (`slate-700`/`600`) for paragraphs, **Ink Faint** (`slate-500`) for labels and metadata; `slate-500` on white is the lightest text allowed.
- **Night** (`slate-950`, `#08090b`), **Night Panel** (`slate-900`), **Night Raised** (`slate-800`): the night stage and the dark theme's panels.

### Status
- **Done Green** (`done-700`, `done-400` in dark) and **Done Green Fill** (`done-600`): a confirmed state, such as a redeemed code on the till page, the "New" items in release notes and the dot on the roadmap's live stage (`done-600`, `done-500` in dark).
- **Caution Amber** (`caution-700`, `caution-400` in dark): warnings and errors, with a pale fill (`caution-50`, `caution-950` in dark), such as a code the till page can't redeem, and the "Fixed" items in release notes. The site has no red.

### Named Rules
**The One Company Rule.** Hey Markham uses the company palette. Don't bring back the old Accent blue-grey, the warm taupe `accent` scale, or any product-only colour.

**The Status Is Not Decoration Rule.** Green and amber appear only when they report a real state (done, can't be used, needs attention), never as accents for variety.

## Typography

**Text and headings:** Mona Sans (variable), self-hosted through `@fontsource-variable/mona-sans`, imported in `RootDocument.tsx`. Headings use `font-display` (the same face) with `font-semibold tracking-tight`.
**Codes and figures:** Geist Mono (`font-mono`), through `@fontsource-variable/geist-mono`.
Chinese falls back to the system's CJK face; French and English use Mona Sans throughout.

### Hierarchy
- **Display** (Mona Sans 600, 2.5rem → 3rem from `sm` → 3.75rem from `lg` → 4.25rem from `xl`, line-height 1.05, tracking −0.03em; Chinese keeps normal tracking at line-height 1.2): the home hero headline only, left-aligned, its two lines set as separate balanced blocks, the second in the night stage's grey (`slate-400`), as on aydenait.com.
- **Headline** (Mona Sans 600, tight, 1.875rem → 3rem): page titles (`h1`).
- **Title** (Mona Sans 600, tight, 1.5rem → 3rem): section headings, with `text-balance`. Section numerals (01, 02…) are tabular.
- **Lead** (400, 1.125rem → 1.25rem): the line under a page title or section heading, when it carries content.
- **Body** (400, 1rem, line-height 1.625): running text; answer bodies run at 1.125rem. Reading columns are capped at `max-w-3xl`, running text at 68ch.
- **Body Small** (0.875rem): cards, nav, footer, forms and metadata.
- **Label** (500, 0.75–0.875rem, sentence case, Ink Faint): the small label above a section title or naming a list ("What it does", "Things you can ask"). Never uppercase or tracked.

### Typesetting
Set once in `globals.css` (base layer), so pages don't repeat it:
- Headings (`h1`–`h4`) balance their lines and never hyphenate; paragraphs and list items use `text-wrap: pretty`.
- `<time>` and tables use tabular numerals; add `tabular-nums` wherever figures stack or sit in a column.
- **Chinese:** strict line breaking, automatic spacing where Chinese meets Latin letters or digits, normal tracking on headings. Titles that come from data or copy go through `Phrases` (`apps/frontend/src/components/Phrases.tsx`).
- **French:** guillemets and colons take a non-breaking space (U+00A0), so punctuation never starts a line. Running text hyphenates below 640px; headings don't.

### Named Rules
**The No Shouting Rule.** No uppercase tracked labels anywhere (the exceptions: a code a person types, such as the till page's code field, and "Solutions" in the company lock-up, both in Geist Mono).

**The Small-Sizes-Carry-Content Rule.** 0.875rem is the working size for UI text: keep it at `slate-500` or darker on light surfaces (`slate-400` or lighter in dark mode) to stay at WCAG AA contrast.

## Layout

The site shell is a fixed 64px header over a centred `max-w-7xl` (80rem) container with 16 / 24 / 32px gutters at phone / `sm` / `lg`. Home page sections are full-width bands with 64px vertical padding (80px from `md`) and 24px side padding, alternating Paper, Paper Tint and the neutral band (`slate-100`) (slate-950 and slate-900 in dark mode) and joined by a 1px rule. The home hero is on the night stage in both themes, with the stage's overhead light and nothing else, and the exception to the centred stack: an asymmetric 7 + 5 column grid from `lg`, the headline, lead, the "Try it" pill and the line saying the app is coming soon left-aligned on the left, and on the right the app answering a real question with the Try Card laid over its lower half; on phones it stacks headline, button, card, app. A section's eyebrow, title and lead sit centred in `max-w-3xl`; its content below goes to `max-w-5xl`–`max-w-7xl` in 2–4 column grids that fall to one column on phones. Not every band is centred: the everyday-jobs section holds its title in a sticky left column (4 of 12) beside ruled scenario rows and a two-column topic index. Each scenario row leads with the resident's own question in Mona Sans 700 at 1.5rem → 2rem (tight tracking; Chinese at normal tracking and line-height 1.35), its opening quote mark hanging in the margin, under a small line of the two-digit tabular number and the job's name as a Mona Sans semibold heading; what the app does follows as plain ruled rows (no check icons) beside the flat, bordered app crop. The closing band has no eyebrow: its headline is set large and left (8 of 12), and beside it, set off by a 1px rule, the tagline, the one Try it button and the four facts that make it easy to try (no account needed, and so on) as a two-column ruled list. There is no separate trust bar. The app band sets its title large and left with the store buttons beside it, then the app screens stand on one counter rule (see App Showcase). The search comparison sets its title and lead left (5 of 12) beside the real question at display size, then runs the three paths side by side in one ruled ledger (see Search Comparison). The roadmap sets its title large and left, then runs its three stages along one track (see Roadmap). Prefer ruled rows and lists to grids of identical icon cards when the items are text. Reading pages (answers, winter, legal, support) are a single `max-w-3xl` column, with running text capped at 65ch.

Breakpoints are Tailwind's defaults (640 / 768 / 1024 / 1280px). Desktop navigation appears at 1024px, or at 1280px for French, whose longer labels need the room. Below that the header shows a menu button that opens a full-width panel.

Every page ends the same way: the one line saying when it was checked or updated (and, on answer and winter pages, that rules can change), then the site footer. The home page has no checked line; it ends with the closing band and the footer.

### Named Rules
**The Once At The Foot Rule.** A disclaimer and "last checked/updated" appear once per page, at the bottom, never per section (see CLAUDE.md).

## Elevation & Depth

Flat, as on aydenait.com. Cards and panels sit on the page with a 1px rule and a fill one step off the background; bands are separated by a neutral tint and a 1px rule. There are no drop shadows on keys, cards or the header; the header gains a hairline when the page scrolls under it. Depth on the night stage comes from its overhead light, not from shadows. The only shadows left are on things that genuinely float: the language menu and the example chat panel.

### Named Rules
**The Flat-By-Default Rule.** A card at rest has a border, not a shadow. Don't add shadows for emphasis.

## Shapes

Rounded and consistent, as on aydenait.com. Full pills for the keys on resident-facing pages, badges, step numbers and filters; 12px for the till page's keys and code field; 8px for the logo and the outlined copy-code button; 12px for menus and frames inside a panel; 16px for cards, panels and chat bubbles. Chat bubbles tighten one corner to 2px on the speaker's side (top right for the resident, top left for the answer). Borders are 1px slate; a featured card uses a 2px Accent border. Icons are Lucide line icons at 16–20px, set in 36–40px icon tiles inside cards.

### Named Rules
**The Pill Means Action Rule.** Every key a resident sees is a pill, as on aydenait.com. The one exception is the till page, a staff tool used at the counter, whose keys and code field have 12px corners.

## Components

### Buttons
The company's keys. Each label is the action it performs ("Get snow alerts", "Check code").
- **Key (primary):** a solid ink pill (`bg-slate-950 text-white`, `dark:bg-white dark:text-slate-950`), medium or semibold text, 12px × 24px. Hover steps the fill one grey (`slate-800`, `slate-200` in dark). No shadow and no lift.
- **Hero key:** on the night stage, a white pill with ink text, 14px × 28px, 1.125rem, with an up-right arrow when it opens the live assistant in a new tab.
- **Focus:** a 4px ring in the accent (`ring-primary-300`) or the global outline.
- **Secondary:** an outlined key (Rule Strong border, `slate-800` text; slate-700 border and slate-100 text in dark); hover fills Paper Tint (slate-900 in dark). It appears only on the till page, with the till's 12px corners. The invite page's copy-code button is a smaller outlined button with 8px corners.
- **Store buttons:** live badges are black with a white store name; a store not yet listed shows a dashed-border "Coming soon" badge that isn't a link.

### Try Card (signature)
The home hero's "try it" moment. From `lg` the right column is a small scene: the real app screenshot stands upright in a flat phone frame (slate-900 bezel, 4px slate-700 rim, no shadow, as in the App Showcase), and the card lies over the phone's lower half with its top edge just under the answer, so the resident's question and the whole answer stay readable above it. The card spans the whole column, flush with the phone's right edge, so no sliver of the screenshot shows beside it and the French questions keep to one line; the phone is cropped 24px above the card's foot, so its lower edge never peeks out below the card. The phone grows with the column (240px, 320px from `xl`, 336px from `2xl`) and the card's top offset grows with it; the phone is decorative for pointer events and hidden on phones, which meet the screenshots in the app band. The hero is pinned to the night stage, so the card is always dark: a 16px-corner `slate-950` card with a 1px `slate-700` border and no shadow. A small Ink Faint label (`slate-400`) names the list ("Things you can ask"), then real questions run as ruled rows, each led by a two-digit tabular index in Ink Faint and set in Ink at 1rem → 1.125rem. Each question's opening quote mark hangs (negative text indent), so a wrapped line starts under the first word, not under the “ or «. The rows are a list, not buttons. The lead ends on the honest limit ("If it doesn’t know, it says so.") set on its own line in Ink semibold, the one emphasis in the hero's text, capped with the lead at 56ch. The hero's one pill button ("Try it"), which opens the live assistant, sits under the lead at every width, so it is always on the first screen; the card has no button. In Chinese the headline's lines go through `Phrases`, so the second line breaks after ，and never inside 交给 Hey Markham; on phones the Chinese headline starts at 2.125rem so that phrase fits on one line at 360px.

### Badges
- **Badges:** small Accent Mist (`primary-50`) pills with Accent Deep (`primary-700`) text for short status, such as "Latest" on the release notes (`primary-950` with `primary-300` text in dark).

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** Paper on tinted bands, Paper Tint on white bands; Night Raised at 60% or Night Panel in dark mode.
- **Shadow Strategy:** none at rest (see Elevation).
- **Border:** 1px Rule (slate-700/800 in dark).
- **Internal Padding:** 24px, 32px from `md` on the larger feature cards.

### Inputs / Fields
- **Style:** white fill (slate-900 in dark), 1px Rule Strong border (slate-700 in dark), 12px corners, 12px × 16px padding, slate-500 placeholder. Labels sit above in Body Small 500. The one field on the site is the till page's code field.
- **Focus:** a 4px `primary-300` ring. Everything else uses the global focus outline: 2px `primary-500` at a 2px offset.
- **Error:** the field keeps its edge; the problem is shown in an amber message below it (see Caution Amber).

### Navigation
- **Header:** fixed, 64px, on the night stage in both themes (97% `slate-950`, solid while the phone menu is open), as aydenait.com's navbar; a hairline appears under it once the page scrolls. Logo and wordmark on the left; Body Small 500 links in white that turn `primary-200` on hover (the header is always on the night stage), each a 44px row; the page you're on is marked in `primary-200` with a 2px underline at a 6px offset. Theme toggle and language switcher at the far right, both 44px tall; no button in the header (the hero carries "Try it"). On phones the bar holds the language switcher and the menu button, and the theme toggle sits at the foot of the menu.
- **Mobile:** the bar holds the logo, the language switcher and a 44px menu button; the theme toggle moves into the menu so the bar fits at 360px. The menu is a solid sheet filling the screen under the bar, and the page behind it doesn't scroll. Its links are ruled rows of Mona Sans 600 at 1.25rem, each led by a two-digit tabular index in Ink Faint, like the Try Card's rows; the current page turns `primary-200`. The theme toggle sits at the foot. The sheet opens with its height on an exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`, 0.5s); under reduced motion it only fades. Escape closes it and returns focus to the menu button.
- **Footer:** on the night stage in both themes, as on aydenait.com, with the header's gutters. From `lg` a 12-column grid: the wordmark, the tagline at Lead size and, under it, "A product of" with the AydenAIT Solutions lock-up (`CompanyWordmark.tsx`, the same lock-up as aydenait.com's `Wordmark`) linking to aydenait.com (4 columns), then Explore, Resources and Contact (3, 3 and 2). Column headings are small sentence-case labels; links are Body Small in Ink Faint that turn Accent and underline on hover, 44px rows below `lg` and 36px from it, and links that leave the site carry a small ↗. The phone number is tabular. A ruled foot row carries the copyright.

### Chat Example (signature)
A 16px-corner Paper Tint `<figure>` with `shadow-xl` holding a real exchange, beside the numbered answer steps (it stays in view while they scroll past from `lg`). Its caption ("A real example") sits in a ruled head row. The resident's message is a Accent Deep bubble on the right; the answer is a bordered white bubble on the left with its official source in a ruled foot row inside the bubble; the next step follows as a pill. Small filled step numbers (28px, tabular) mark the parts of the exchange that show a numbered step, and match the 40px numbers on the steps' rail; screen readers hear "Step n". The trust points close the panel in a ruled row. It shows how the product works rather than describing it.

### App Showcase
The home page's app band. The head is asymmetric from `lg`: eyebrow and a 3rem Mona Sans semibold title left (7 of 12 columns), and the download block right, set off by a 1px rule (the download heading, the two store buttons and the "What's new" link with a tabular version number). Below, four real app screenshots in flat phone frames (slate-900 bezel, 4px slate-700 rim, no shadow) stand on one shared 1px Rule Strong "counter" line that crops their lower part. Their tops step down by different amounts like a skyline (two columns on phones, four from `lg`), and each screen is captioned under the line with a two-digit tabular number in Accent and its title as a Mona Sans semibold heading, with no explanation under it. The other app features follow as a ruled list of titles. No tiles, no icon chips and no hover lift on the screens.

### Search Comparison
The home page's "Why not just search markham.ca?" band. The head is asymmetric from `lg`: eyebrow, title and lead on the left (5 of 12 columns), and on the right, set off by a 1px rule, the one real question in Mona Sans 700 at 1.875rem → 3rem (tight tracking, Chinese at normal tracking and line-height 1.25) under a small "A real question" label. Below, the three paths are one 16px-corner bordered ledger split by 1px rules (stacked on phones, three columns from `lg`), not three cards. Each column has a two-digit tabular number and a Mona Sans semibold heading, then what the resident sees: the menu path stepping one indent deeper per click, the search field with its query over a dashed empty results box, and the answer as a chat answer bubble with its source. The columns share three subgrid rows, so each outcome sits on one rule at the foot and reads across in Ink semibold. Only the Hey Markham column is tinted (the neutral band (`slate-100`); Night Raised in dark). No red or green: these outcomes are comparisons, not states.

### Roadmap
The home page's Now / Next / Later band. A left-set eyebrow and a 3rem Mona Sans semibold title, then one 2px track: across the top from `lg`, down the left on phones. The track is solid Accent out of the live stage and dashed out of Next, and it stops at Later. Each stage starts with a 20px marker on the track (Now filled with a check, Next an outlined ring, Later a dashed slate ring), cut out of the line by a ring of the band colour. Under it: the stage label as an eyebrow (Now's led by a small green dot, because it reports that the stage is live; Next and Later have none), the stage theme as a Mona Sans semibold heading, and its items as ruled rows (the title only, in Mona Sans 600). The columns narrow as the stages get further away (5, 4 and 3 of 12) and Now's heading is a step larger; from `lg` the stages share a subgrid, so the three lists start on one line. No cards, no icon tiles, no amber, and no shadow.

### Answer Pages
The `/answers` index and each answer page, one `max-w-3xl` column. The index opens on its title alone, a 2.25rem → 3rem Mona Sans semibold headline with `text-balance`, then the questions as one ruled, numbered list (most asked first): each row is the whole link, a two-digit tabular index in Ink Faint, the question in Ink at 1.125rem → 1.25rem with `text-pretty`, and a small arrow that slides 4px on hover (not under reduced motion). An answer page leads with a back link to the index (arrow and "Markham answers"), the question as a 1.875rem → 2.75rem balanced headline, and the answer at 1.125rem, line-height 1.7, capped at 65ch. Citations are small 24px numbered chips with 6px corners (`primary-100`, Accent Deep text, tabular; slate-800 in dark), and each source repeats its chip beside its title, with its site (markham.ca) under it as data. The sources sit under a Rule Strong line and a Accent label, not in a card. "More questions" reuses the index's ruled list under a Mona Sans semibold heading. Then the one foot line.

### Winter Guide
`/winter` and `/zh/winter`, one `max-w-3xl` column. The title is split at its colon into two balanced lines, 2.25rem → 3rem Mona Sans semibold: the place in Ink, the topics in Accent (primary-300 in dark), with one "Get snow alerts" button under it and a rule closing the header. "When it snows" runs the rules as one numbered list, most important first: the first rule leads on a borderless the neutral band (`slate-100`) panel (slate-900 in dark) with a 1.5rem → 1.75rem Mona Sans semibold heading and its detail at Lead size; the rest follow as ruled rows, each a two-digit tabular index in Ink Faint, a 1.125rem → 1.25rem Mona Sans semibold heading and its detail capped at 68ch. Each rule's City page sits on its own line under the detail as a 44px link with ↗, never inside the sentence. Each rule keeps its `id` (`#snow-clearing`, `#overnight`…), clears the header when linked to, and a linked row rests tinted (no animation). The winter questions reuse the answers index's ruled, numbered rows with the sliding arrow. Then the one foot line. No cards and no authored moment.

### About Page
`/about`, `/zh/about` and `/fr/about`, in `max-w-6xl` bands joined by 1px rules, with no hero glow or gradient. The head is asymmetric from `lg`: eyebrow and the company name as a 2.25rem → 3rem Mona Sans semibold headline on the left (5 of 12), the lead at Lead size (capped at 60ch) and the company link on the right, set off by a 1px rule. The services hold their heading and lead in a sticky left column (4 of 12) beside ruled rows: a two-digit tabular index in Ink Faint, the service title in Mona Sans 600 at 1.125rem, and what it does beside it (under it on phones). The products are a directory board: one 16px-corner bordered panel with a ruled row per sector (the sector as a 0.75rem eyebrow, products as ruled rows of name and line), the "All products" link beside the heading, and the Hey Markham row tinted with its "You're here" pill (see Motion). "In practice" sets its heading and link left and the four points as a two-column ruled list with small Accent checks. It closes like the home page: a large left-set Mona Sans semibold headline on the neutral band (`slate-100`) (slate-950 in dark) with the text, the booking button and the email beside it. No icon tiles and no card grids. Headings go through `Phrases`; text links are 44px rows with a 4px underline offset.

### Motion
Movement is rare and authored. Content is in place on first paint: no scroll reveals, no entrance fades or rises, and the header doesn't animate in. Each page has at most one authored moment, which uses an exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), plays once, rests in its final state when scripts fail, and doesn't run under reduced motion. Small state transitions stay: colour changes, the header's hairline appearing as the page scrolls, and the mobile menu's height. Buttons don't lift.

**The home hero's write-on** is the one authored moment on the home page: the headline's second line is revealed left to right by a clip-path over 1.1s with an exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), after a 0.2s pause. It clips only, never fades or moves, so the headline is in place for first paint. Under reduced motion it doesn't run. Nothing else on the home page animates. Class: `.hero-write-on` in `globals.css`.

**About's "You're here" mark** is the one authored moment on About: when the product list is mostly in view, the Hey Markham row's Accent Mist tint (`primary-50`; primary-900 at 30% in dark) is laid down from the left behind its text, like a marker on a directory board, over 0.9s after a 0.15s pause. Only the tint moves; the row's text and pill are there from the start, and without scripts or under reduced motion the row simply rests tinted. Classes: `.here-mark` with `data-moment`, played by `PlayOnView` (`apps/frontend/src/components/PlayOnView.tsx`), which adds `.is-played` once.

Other pages (answers, winter, legal) have no authored moment. Add one only where it carries meaning, and never more than one per page.

**The found source** is the one authored moment on an answer page: following a citation chip scrolls its source into view below the header, and the source row lights up in `primary-100` (slate-900 in dark) and settles back to the page over 1.6s with an exponential ease-out, after a 0.15s pause. Under reduced motion the row keeps a steady tint instead (`primary-50`; slate-900 in dark). Class: `.answer-source:target` in `globals.css`.

### Section Label
A small sentence-case label in Ink Faint above a section title. It names the section in two or three words and never repeats the title.

## Do's and Don'ts

### Do:
- **Do** match aydenait.com: night stage at the top and foot, Mona Sans, ink pill keys, neutral greys, the cyan accent for links and marks.
- **Do** change the shared tokens in both repos together (this site's `tailwind.config.ts`, and the `index.css` stylesheet in aydenait-website's `src` folder).
- **Do** give every light surface its dark pairing, and check both themes.
- **Do** use 1px rules and neutral bands for structure; keep cards flat.
- **Do** keep reading columns within `max-w-3xl` and check layouts in English, French and Chinese; French needs the wider breakpoint for navigation.
- **Do** keep movement rare: at most one authored moment per page, and nothing moving under reduced motion.

### Don't:
- **Don't** bring back the old Hey Markham look: the Counter Slate blue-grey, Merriweather headings, Source Sans 3, uppercase eyebrows or shadowed keys.
- **Don't** tint bands cyan; the accent is for links, marks and small badges.
- **Don't** drift toward a glossy AI startup look: no purple-blue gradients, glowing orbs or "magic" styling; the stage light is the only atmosphere, and only on the night stage.
- **Don't** borrow City of Markham colours, crest-like marks or page layouts, or anything that implies endorsement.
- **Don't** add shadows to keys, cards or the header.
- **Don't** put the AydenAIT tile beside the full word "AydenAIT"; the lock-up's first letter is the logo's own A.
- **Don't** add explanatory lines under headings, cards or fields, or a subtitle that restates the title (see CLAUDE.md).
