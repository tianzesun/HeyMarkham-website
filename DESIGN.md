---
name: Hey Markham
description: A city life assistant for Markham residents, with its sources shown.
colors:
  counter-slate: "#486581"
  counter-slate-deep: "#334e68"
  counter-slate-soft: "#829ab1"
  counter-slate-ring: "#9fb3c8"
  counter-slate-haze: "#bcccdc"
  counter-slate-mist: "#f0f4f8"
  counter-slate-ink: "#102a43"
  counter-slate-night: "#0a1929"
  paper: "#ffffff"
  paper-tint: "#f8fafc"
  rule: "#e2e8f0"
  rule-strong: "#cbd5e1"
  ink-faint: "#64748b"
  ink-muted: "#475569"
  ink-body: "#334155"
  ink: "#0f172a"
  night-raised: "#1e293b"
  night-panel: "#0f172a"
  night: "#020617"
  done-green: "#15803d"
  stop-red: "#b91c1c"
  stop-red-edge: "#ef4444"
  caution-amber: "#b45309"
typography:
  display:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "4.25rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
  lead:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  body-sm:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
    letterSpacing: "0.05em"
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
  button-primary:
    backgroundColor: "{colors.counter-slate}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.counter-slate-deep}"
  button-hero:
    backgroundColor: "{colors.counter-slate}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "16px 32px"
  button-hero-hover:
    backgroundColor: "{colors.counter-slate-deep}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-body}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-secondary-hover:
    backgroundColor: "{colors.paper-tint}"
  try-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  badge:
    backgroundColor: "{colors.counter-slate-mist}"
    textColor: "{colors.counter-slate-deep}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
  card-tinted:
    backgroundColor: "{colors.paper-tint}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
  icon-tile:
    backgroundColor: "{colors.counter-slate-mist}"
    textColor: "{colors.counter-slate}"
    rounded: "{rounded.sm}"
    size: "40px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
    width: "256px"
  chat-bubble-resident:
    backgroundColor: "{colors.counter-slate-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  chat-bubble-answer:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  nav-header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-body}"
    height: "{spacing.header}"
---

# Design System: Hey Markham

## Overview

**Creative North Star: "The Front Counter"**

Hey Markham looks like a good service counter: calm, well lit, one clear next step, and someone who will tell you which counter to go to when it isn't this one. A resident walks up with a question about their pickup day or a parking ticket. The answer comes first, its sources sit beside it, and the next step is a single filled button. Nothing competes for attention, because the people at this counter include Chinese-speaking seniors, busy parents and municipal staff judging whether it can be trusted.

The palette is one quiet blue-grey (Counter Slate) on white and slate, with no second brand colour. Headings are set in Merriweather and everything else in Source Sans 3: the serif gives the page the steadiness of a printed notice, and the sans keeps it easy to read in English, French and Chinese. The shapes are friendly rather than official. Pill badges, a pill on the hero's main button, chat bubbles with one tight corner and softly rounded cards make it feel approachable, while thin borders keep it orderly. Surfaces stay flat. Structure comes from borders and tinted bands, and a shadow means something sits above the page.

Dark mode is a full theme, not an afterthought. Every surface has a dark pairing, set with Tailwind's `dark:` class, and the saved or system theme is applied before first paint.

This is not a glossy AI startup. No purple-blue gradients, glowing orbs, sparkle-heavy hero sections or "magic" styling. It is also never mistaken for an official City of Markham page.

**Key Characteristics:**
- One brand colour, Counter Slate, used for actions, links and small labels; everything else is white and slate.
- Merriweather bold headings over Source Sans 3 text.
- Friendly shapes: pills for badges and the hero action, chat bubbles, 16px card corners.
- Flat surfaces with 1px slate borders; shadows only for raised or featured things.
- Light and dark themes are equal, with matching pairs on every surface.
- Rare motion: content is in place when the page loads, with no scroll reveals or entrance fades. A page gets at most one authored moment (the home hero's write-on, About's "You're here" mark), and nothing moves under reduced motion (see Motion).

## Colors

A single muted blue-grey on white and cool slate, with green, red and amber used only to report a state.

### Primary
- **Counter Slate** (`counter-slate`): the one action colour. Filled buttons, links, section eyebrows, icons inside icon tiles, the hero headline's second line. In dark mode, links and eyebrows step up to **Counter Slate Soft** (`counter-slate-soft`) or the haze shade so they stay readable on slate-950.
- **Counter Slate Deep** (`counter-slate-deep`): hover and pressed state for filled buttons; the resident's chat bubble.
- **Counter Slate Mist** (`counter-slate-mist`): the light tint behind feature bands, icon tiles and badges.
- **Counter Slate Haze** (`counter-slate-haze`) and **Ring** (`counter-slate-ring`): text selection, borders on tinted pills, and the 4px focus ring on buttons.
- **Counter Slate Ink / Night** (`counter-slate-ink`, `counter-slate-night`): the deep blue surfaces in dark mode only, marked with `.surface-blue` so focus outlines switch to the haze shade there.

### Neutral
- **Paper** (`paper`) and **Paper Tint** (`paper-tint`): page background and the alternate band and tinted card fill.
- **Rule** (`rule`) and **Rule Strong** (`rule-strong`): 1px borders on cards, the header, the footer and section joins; the stronger rule edges form fields and secondary buttons.
- **Ink** (`ink`): headings and primary text. **Ink Body** (`ink-body`) for nav links and secondary buttons, **Ink Muted** (`ink-muted`) for leads and supporting text, **Ink Faint** (`ink-faint`) for footer links and metadata.
- **Night** (`night`), **Night Panel** (`night-panel`), **Night Raised** (`night-raised`): the dark theme's page, panel and raised-card surfaces, with slate-700/800 borders.

### Status
- **Done Green** (`done-green`): success messages and confirmed states.
- **Stop Red** (`stop-red`, edge `stop-red-edge`): form errors; an invalid field gets the red edge and is described by its error message.
- **Caution Amber** (`caution-amber`): warnings, with a pale amber fill.

### Named Rules
**The One Counter Rule.** Counter Slate is the only brand colour. The warm taupe `accent` scale in `tailwind.config.ts` is not part of the system; don't use it.

**The Status Is Not Decoration Rule.** Green, red and amber appear only when they report a real state (sent, invalid, needs attention), never as accents for variety.

## Typography

**Display Font:** Source Sans 3 (with system-ui, sans-serif)
**Heading Font:** Merriweather, bold only (with Georgia, serif)
**Body Font:** Source Sans 3 (with system-ui, sans-serif)

**Character:** Merriweather's sturdy serif gives headings the weight of a printed public notice; Source Sans 3 is plain, open and legible at small sizes and across languages. Only Merriweather 700 is loaded, so every serif on the site is a bold heading.

### Hierarchy
- **Display** (Source Sans 3 700, 2.5rem → 3rem from `sm` → 3.75rem from `lg` → 4.25rem from `xl`, line-height 1.08, tracking −0.02em; Chinese keeps normal tracking at line-height 1.2): the home hero headline only (Chinese starts at 2.125rem below `sm`), left-aligned, its two lines set as separate balanced blocks, the second in Counter Slate.
- **Headline** (Merriweather 700, 1.875rem → 2.25rem, up to 3rem on About, the answers index and the winter guide): page titles (`h1`) on About, answers and the winter page.
- **Title** (Merriweather 700, 1.5rem → 1.875rem, 2.25rem on the bands that open the home page, the everyday-jobs and improvement sections; up to 3rem for the closing band's left-set headline): section headings, with `text-balance`. Section numerals (01, 02…) are Source Sans 3 with `tabular-nums`, never Merriweather.
- **Lead** (Source Sans 3 400, 1.125rem → 1.25rem): the line under a page title or section heading, when it carries content.
- **Body** (Source Sans 3 400, 1rem, line-height 1.625): running text; answer bodies run at 1.125rem. Reading columns are capped at `max-w-3xl` (48rem), and the running text inside them at 68ch (answer bodies, winter rules) so lines stay within 65–75 characters.
- **Body Small** (0.875rem): the default for cards, nav, footer, forms and metadata; the most used size on the site.
- **Label / Eyebrow** (Source Sans 3 600, 0.875rem, uppercase, letter-spacing 0.05em): the small label above a section title, in Counter Slate; 0.75rem inside cards.

### Typesetting
Set once in `globals.css` (base layer), so pages don't repeat it:
- Headings (`h1`–`h4`) balance their lines and never hyphenate; paragraphs and list items use `text-wrap: pretty` to avoid one-word last lines.
- `<time>` and tables use tabular numerals; add `tabular-nums` wherever figures stack or sit in a column (numbered lists, versions, step numbers).
- **Chinese:** strict line breaking (no line starts with closing punctuation), automatic spacing where Chinese meets Latin letters or digits, normal tracking on headings. Page titles and section headings that come from data or copy go through `Phrases` (`apps/frontend/src/components/Phrases.tsx`), which keeps each phrase between full-width punctuation on one line, so a title breaks at ：or 、 rather than inside a word.
- **French:** guillemets and colons take a non-breaking space (`« Ville »`, `exemple :`), written as U+00A0 in the copy, so punctuation never starts a line. Running text hyphenates below 640px; headings don't.
- Every reading-page heading is Merriweather 700, including small ones such as "Sources"; card titles stay Source Sans 3 600.

### Named Rules
**The Serif Means Heading Rule.** Merriweather is for headings only, and only in bold. Body copy, buttons, labels and numbers are always Source Sans 3.

**The Small-Sizes-Carry-Content Rule.** 0.875rem is the working size for UI text, so keep it at Ink Muted or darker on light surfaces (slate-400 or lighter in dark mode) to stay at WCAG AA contrast.

## Layout

The site shell is a fixed 64px header over a centred `max-w-7xl` (80rem) container with 16 / 24 / 32px gutters at phone / `sm` / `lg`. Home page sections are full-width bands with 64px vertical padding (80px from `md`) and 24px side padding, alternating Paper, Paper Tint and Counter Slate Mist (slate-950, slate-900 and the deep blue in dark mode) and joined by a 1px rule. The home hero is a flat Paper Tint band (slate-900 in dark) with no gradient, glow or pattern, and the exception to the centred stack: an asymmetric 7 + 5 column grid from `lg`, the headline, lead, the "Try it" pill and the app badges left-aligned on the left, and on the right the app answering a real question with the Try Card laid over its lower half; on phones it stacks headline, button, card, app. A section's eyebrow, title and lead sit centred in `max-w-3xl`; its content below goes to `max-w-5xl`–`max-w-7xl` in 2–4 column grids that fall to one column on phones. Not every band is centred: the everyday-jobs section holds its title in a sticky left column (4 of 12) beside ruled scenario rows and a two-column topic index. Each scenario row leads with the resident's own question in Source Sans 3 700 at 1.5rem → 2rem (tight tracking; Chinese at normal tracking and line-height 1.35), its opening quote mark hanging in the margin, under a small line of the two-digit tabular number and the job's name as a Merriweather heading; what the app does follows as plain ruled rows (no check icons) beside the flat, bordered app crop. The closing band has no eyebrow: its headline is set large and left (8 of 12), and beside it, set off by a 1px rule, the tagline, the one Try it button and the four facts that make it easy to try (no account needed, and so on) as a two-column ruled list. There is no separate trust bar. The app band sets its title large and left with the store buttons beside it, then the app screens stand on one counter rule (see App Showcase). The search comparison sets its title and lead left (5 of 12) beside the real question at display size, then runs the three paths side by side in one ruled ledger (see Search Comparison). The roadmap sets its title large and left, then runs its three stages along one track (see Roadmap). Prefer ruled rows and lists to grids of identical icon cards when the items are text. Reading pages (answers, winter, legal, support) are a single `max-w-3xl` column, with running text capped at 65ch.

Breakpoints are Tailwind's defaults (640 / 768 / 1024 / 1280px). Desktop navigation appears at 1024px, or at 1280px for French, whose longer labels need the room. Below that the header shows a menu button that opens a full-width panel.

Every page ends the same way: the one line saying when it was checked or updated (and, on answer and winter pages, that rules can change), then the site footer carrying the independence notice once. The home page has no checked line; it ends with the closing band and the footer.

### Named Rules
**The Once At The Foot Rule.** The independence notice and "last checked/updated" appear once per page, at the bottom, never per section (see CLAUDE.md).

## Elevation & Depth

Flat by default. Cards and panels sit on the page with a 1px Rule border and a fill one step off the background; bands are separated by tint and a 1px rule, not by shadow. Shadows mark something that floats or that you should look at first.

### Shadow Vocabulary
- **Button rest** (`shadow-sm`): filled call-to-action buttons, paired with a 2px hover lift.
- **Header on scroll** (`box-shadow: 0 4px 20px -5px rgba(15,23,42,0.08)`, `rgba(0,0,0,0.25)` in dark): the fixed header gains this soft shadow and a 1px rule only after the page scrolls under it.
- **Hero action** (`shadow-lg` tinted Counter Slate at 25%): the one pill button in the home hero.
- **Floating** (`shadow-lg` / `shadow-xl`): the language menu, the example chat panel, the featured card in a row of options, and the Try Card where it lies over the hero's phone (from `lg`; slate-900 at 10%, black at 40% in dark).

### Named Rules
**The Flat-By-Default Rule.** A card at rest has a border, not a shadow. Add a shadow only when the element floats above the page or is the one featured choice in its row.

## Shapes

Friendly, rounded and consistent. Four corners cover everything: 8px for buttons, fields, icon tiles and logo; 12px for menus and the buttons on reading and till pages; 16px for cards, panels and chat bubbles; and full pills for badges, step numbers, the hero action and some store and share buttons. Chat bubbles tighten one corner to 2px on the speaker's side (top right for the resident, top left for the answer). Borders are 1px slate; a featured card uses a 2px Counter Slate border. Icons are Lucide line icons at 16–20px, set in 36–40px icon tiles inside cards.

### Named Rules
**The Pill Means Invitation Rule.** Pills are for things a resident can try or recognise at a glance (badges, the hero's "try it" action). Working buttons in forms and panels keep the 8–12px corner.

## Components

### Buttons
Friendly and direct. Each label is the action it performs ("Get snow alerts", "Check code").
- **Shape:** gently rounded (8px); 12px on reading and till pages.
- **Primary:** Counter Slate fill, white Source Sans 3 500–600 text, 12px × 24px padding (10px × 20px in the header), `shadow-sm`.
- **Hover / Focus:** fill deepens to Counter Slate Deep and the button lifts 2px (no lift under reduced motion); keyboard focus shows a 4px Counter Slate Ring.
- **Hero:** a full pill, 16px × 32px, 1.125rem semibold, with an up-right arrow when it opens the live assistant in a new tab.
- **Secondary:** white with a Rule Strong border and Ink Body text; hover fills Paper Tint. Used for "Cancel" and "Scan again" on the till page and the language switcher.
- **Store buttons:** live badges are black with a white store name; a store not yet listed shows a dashed-border "Coming soon" badge that isn't a link.

### Try Card (signature)
The home hero's "try it" moment. From `lg` the right column is a small scene: the real app screenshot stands upright in a flat phone frame (slate-900 bezel, 4px slate-700 rim, no shadow, as in the App Showcase), and the card lies over the phone's lower half with its top edge just under the answer, so the resident's question and the whole answer stay readable above it. The card spans the whole column, flush with the phone's right edge, so no sliver of the screenshot shows beside it and the French questions keep to one line; the phone is cropped 24px above the card's foot, so its lower edge never peeks out below the card. The phone grows with the column (240px, 320px from `xl`, 336px from `2xl`) and the card's top offset grows with it; the phone is decorative for pointer events and hidden on phones, which meet the screenshots in the app band. The card is a 16px-corner Paper card (Night, slate-950, in dark, a step off the slate-900 band) with a 1px Rule border; it is flat on phones and carries the Floating shadow only where it lies over the phone. A Counter Slate eyebrow names the list ("Things you can ask"), then real questions run as ruled rows, each led by a two-digit tabular index in Ink Faint and set in Ink at 1rem → 1.125rem. Each question's opening quote mark hangs (negative text indent), so a wrapped line starts under the first word, not under the “ or «. The rows are a list, not buttons. The lead ends on the honest limit ("If it doesn’t know, it says so.") set on its own line in Ink semibold, the one emphasis in the hero's text, capped with the lead at 56ch. The hero's one pill button ("Try it"), which opens the live assistant, sits under the lead at every width, so it is always on the first screen; the card has no button. In Chinese the headline's lines go through `Phrases`, so the second line breaks after ，and never inside 交给 Hey Markham; on phones the Chinese headline starts at 2.125rem so that phrase fits on one line at 360px.

### Badges
- **Badges:** small Counter Slate Mist pills with Counter Slate Deep text for short status, such as "Latest" on the release notes.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** Paper on tinted bands, Paper Tint on white bands; Night Raised at 60% or Night Panel in dark mode.
- **Shadow Strategy:** none at rest (see Elevation); the featured card in a set gets a 2px Counter Slate border and `shadow-xl`.
- **Border:** 1px Rule (slate-700/800 in dark).
- **Internal Padding:** 24px, 32px from `md` on the larger feature cards.

### Inputs / Fields
- **Style:** white fill, 1px Rule Strong border, 8px corners, 12px × 16px padding, slate-500 placeholder. Labels sit above in Body Small 500.
- **Focus:** a 2px Counter Slate ring at 40% (white at 60% on the dark blue band).
- **Error:** the border turns Stop Red Edge and the field is described by its error message.

### Navigation
- **Header:** fixed, 64px, 97% white (slate-900 in dark), solid while the phone menu is open. Logo and wordmark on the left; Body Small 500 links in Ink Body that turn Counter Slate on hover, each a 44px row; the page you're on is marked in Counter Slate Deep with a 2px underline at a 6px offset. Theme toggle and language switcher at the far right, both 44px tall; no button in the header (the hero carries "Try it"). On phones the bar holds the language switcher and the menu button, and the theme toggle sits at the foot of the menu.
- **Mobile:** the bar holds the logo, the language switcher and a 44px menu button; the theme toggle moves into the menu so the bar fits at 360px. The menu is a solid sheet filling the screen under the bar, and the page behind it doesn't scroll. Its links are ruled rows of Source Sans 3 600 at 1.25rem, each led by a two-digit tabular index in Ink Faint, like the Try Card's rows; the current page turns Counter Slate. The primary button (48px) and the theme toggle sit together at the foot. The sheet opens with its height on an exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`, 0.5s); under reduced motion it only fades. Escape closes it and returns focus to the menu button.
- **Footer:** on Paper (slate-950 in dark) with a top rule and the header's gutters. From `lg` a 12-column grid: the wordmark and the tagline at Lead size in Ink Body (4 columns), then Explore, Resources and Contact (3, 3 and 2). Column headings are eyebrows (0.75rem, uppercase, Counter Slate); links are Body Small in Ink Faint that turn Counter Slate and underline on hover, 44px rows below `lg` and 36px from it, and links that leave the site carry a small ↗. The phone number is tabular. A ruled foot row carries the copyright on the left and the independence notice, once, on the right (stacked on phones).

### Chat Example (signature)
A 16px-corner Paper Tint `<figure>` with `shadow-xl` holding a real exchange, beside the numbered answer steps (it stays in view while they scroll past from `lg`). Its caption ("A real example") sits in a ruled head row. The resident's message is a Counter Slate Deep bubble on the right; the answer is a bordered white bubble on the left with its official source in a ruled foot row inside the bubble; the next step follows as a pill. Small filled step numbers (28px, tabular) mark the parts of the exchange that show a numbered step, and match the 40px numbers on the steps' rail; screen readers hear "Step n". The trust points close the panel in a ruled row. It shows how the product works rather than describing it.

### App Showcase
The home page's app band. The head is asymmetric from `lg`: eyebrow and a 3rem Merriweather title left (7 of 12 columns), and the download block right, set off by a 1px rule (the download heading, the two store buttons and the "What's new" link with a tabular version number). Below, four real app screenshots in flat phone frames (slate-900 bezel, 4px slate-700 rim, no shadow) stand on one shared 1px Rule Strong "counter" line that crops their lower part. Their tops step down by different amounts like a skyline (two columns on phones, four from `lg`), and each screen is captioned under the line with a two-digit tabular number in Counter Slate and its title as a Merriweather heading, with no explanation under it. The other app features follow as a ruled list of titles. No tiles, no icon chips and no hover lift on the screens.

### Search Comparison
The home page's "Why not just search markham.ca?" band. The head is asymmetric from `lg`: eyebrow, title and lead on the left (5 of 12 columns), and on the right, set off by a 1px rule, the one real question in Source Sans 3 700 at 1.875rem → 3rem (tight tracking, Chinese at normal tracking and line-height 1.25) under a small "A real question" label. Below, the three paths are one 16px-corner bordered ledger split by 1px rules (stacked on phones, three columns from `lg`), not three cards. Each column has a two-digit tabular number and a Merriweather heading, then what the resident sees: the menu path stepping one indent deeper per click, the search field with its query over a dashed empty results box, and the answer as a chat answer bubble with its source. The columns share three subgrid rows, so each outcome sits on one rule at the foot and reads across in Ink semibold. Only the Hey Markham column is tinted (Counter Slate Mist; Night Raised in dark). No red or green: these outcomes are comparisons, not states.

### Roadmap
The home page's Now / Next / Later band. A left-set eyebrow and a 3rem Merriweather title, then one 2px track: across the top from `lg`, down the left on phones. The track is solid Counter Slate out of the live stage and dashed out of Next, and it stops at Later. Each stage starts with a 20px marker on the track (Now filled with a check, Next an outlined ring, Later a dashed slate ring), cut out of the line by a ring of the band colour. Under it: the stage label as an eyebrow (Now's led by a small green dot, because it reports that the stage is live; Next and Later have none), the stage theme as a Merriweather heading, and its items as ruled rows (the title only, in Source Sans 3 600). The columns narrow as the stages get further away (5, 4 and 3 of 12) and Now's heading is a step larger; from `lg` the stages share a subgrid, so the three lists start on one line. No cards, no icon tiles, no amber, and no shadow.

### Answer Pages
The `/answers` index and each answer page, one `max-w-3xl` column. The index opens on its title alone, a 2.25rem → 3rem Merriweather headline with `text-balance`, then the questions as one ruled, numbered list (most asked first): each row is the whole link, a two-digit tabular index in Ink Faint, the question in Ink at 1.125rem → 1.25rem with `text-pretty`, and a small arrow that slides 4px on hover (not under reduced motion). An answer page leads with a back link to the index (arrow and "Markham answers"), the question as a 1.875rem → 2.75rem balanced headline, and the answer at 1.125rem, line-height 1.7, capped at 65ch. Citations are small 24px numbered chips (Counter Slate Mist, Counter Slate Deep text, tabular; slate-800 in dark), and each source repeats its chip beside its title, with its site (markham.ca) under it as data. The sources sit under a Rule Strong line and a Counter Slate label, not in a card. "More questions" reuses the index's ruled list under a Merriweather heading. Then the one foot line.

### Winter Guide
`/winter` and `/zh/winter`, one `max-w-3xl` column. The title is split at its colon into two balanced lines, 2.25rem → 3rem Merriweather: the place in Ink, the topics in Counter Slate (primary-300 in dark), with one "Get snow alerts" button under it and a rule closing the header. "When it snows" runs the rules as one numbered list, most important first: the first rule leads on a borderless Counter Slate Mist panel (slate-900 in dark) with a 1.5rem → 1.75rem Merriweather heading and its detail at Lead size; the rest follow as ruled rows, each a two-digit tabular index in Ink Faint, a 1.125rem → 1.25rem Merriweather heading and its detail capped at 68ch. Each rule's City page sits on its own line under the detail as a 44px link with ↗, never inside the sentence. Each rule keeps its `id` (`#snow-clearing`, `#overnight`…), clears the header when linked to, and a linked row rests tinted (no animation). The winter questions reuse the answers index's ruled, numbered rows with the sliding arrow. Then the one foot line. No cards and no authored moment.

### About Page
`/about`, `/zh/about` and `/fr/about`, in `max-w-6xl` bands joined by 1px rules, with no hero glow or gradient. The head is asymmetric from `lg`: eyebrow and the company name as a 2.25rem → 3rem Merriweather headline on the left (5 of 12), the lead at Lead size (capped at 60ch) and the company link on the right, set off by a 1px rule. The services hold their heading and lead in a sticky left column (4 of 12) beside ruled rows: a two-digit tabular index in Ink Faint, the service title in Source Sans 3 600 at 1.125rem, and what it does beside it (under it on phones). The products are a directory board: one 16px-corner bordered panel with a ruled row per sector (the sector as a 0.75rem eyebrow, products as ruled rows of name and line), the "All products" link beside the heading, and the Hey Markham row tinted with its "You're here" pill (see Motion). "In practice" sets its heading and link left and the four points as a two-column ruled list with small Counter Slate checks. It closes like the home page: a large left-set Merriweather headline on Counter Slate Mist (slate-950 in dark) with the text, the booking button and the email beside it. No icon tiles and no card grids. Headings go through `Phrases`; text links are 44px rows with a 4px underline offset.

### Motion
Movement is rare and authored. Content is in place on first paint: no scroll reveals, no entrance fades or rises, and the header doesn't animate in. Each page has at most one authored moment, which uses an exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), plays once, rests in its final state when scripts fail, and doesn't run under reduced motion. Small state transitions stay: colour changes, the 2px hover lift on filled buttons, the header's scroll shadow and the mobile menu's height.

**The home hero's write-on** is the one authored moment on the home page: the headline's second line is revealed left to right by a clip-path over 1.1s with an exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), after a 0.2s pause. It clips only, never fades or moves, so the headline is in place for first paint. Under reduced motion it doesn't run. Nothing else on the home page animates. Class: `.hero-write-on` in `globals.css`.

**About's "You're here" mark** is the one authored moment on About: when the product list is mostly in view, the Hey Markham row's Counter Slate Mist tint (primary-900 at 30% in dark) is laid down from the left behind its text, like a marker on a directory board, over 0.9s after a 0.15s pause. Only the tint moves; the row's text and pill are there from the start, and without scripts or under reduced motion the row simply rests tinted. Classes: `.here-mark` with `data-moment`, played by `PlayOnView` (`apps/frontend/src/components/PlayOnView.tsx`), which adds `.is-played` once.

Other pages (answers, winter, legal) have no authored moment. Add one only where it carries meaning, and never more than one per page.

**The found source** is the one authored moment on an answer page: following a citation chip scrolls its source into view below the header, and the source row lights up in Counter Slate Mist (slate-900 in dark) and settles back to the page over 1.6s with an exponential ease-out. Under reduced motion the row keeps a steady tint instead. Class: `.answer-source:target` in `globals.css`.

### Section Eyebrow
Uppercase Label in Counter Slate above a Merriweather section title. It names the section in two or three words and never repeats the title.

## Do's and Don'ts

### Do:
- **Do** use Counter Slate for every action and link, and keep each area to one filled button.
- **Do** set every heading in Merriweather 700 and everything else in Source Sans 3.
- **Do** give every light surface its dark pairing, and check both themes.
- **Do** use 1px slate borders and tinted bands for structure; keep cards flat at rest.
- **Do** keep reading columns within `max-w-3xl` and check layouts in English, French and Chinese; French needs the wider breakpoint for navigation.
- **Do** keep movement rare: at most one authored moment per page (exponential ease-out, played once, final state at rest), small state transitions such as the 2px hover lift, and nothing moving under reduced motion.

### Don't:
- **Don't** use the warm taupe `accent` scale or introduce a second brand colour.
- **Don't** drift toward a glossy AI startup look: no purple-blue gradients, glowing orbs, sparkle-heavy heroes or "magic" styling. The hero is a flat tinted band; no surface carries a glow, gradient wash or dot pattern.
- **Don't** borrow City of Markham colours, crest-like marks or page layouts, or anything that implies endorsement.
- **Don't** add a resting shadow to ordinary cards, or stack shadows to create hierarchy.
- **Don't** use Merriweather for body text, buttons or labels, or load other Merriweather weights.
- **Don't** add scroll reveals or the same fade to every element; content is in place when the page loads.
- **Don't** add explanatory lines under headings, cards or fields, or a subtitle that restates the title (see CLAUDE.md).
