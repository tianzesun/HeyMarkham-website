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

<!-- impeccable:design-map -->
Name: Hey Markham
Colors: primary: accent #08687f; tertiary: glow #9682ff; neutral: paper #ffffff; status: done-green #047857; primary: accent-deep #054b5c; primary: accent-night #4cd3ea (+15 more in the sidecar)
Fonts: Mona Sans Variable (display, headline, title, lead, body, body-sm, label); Geist Mono Variable (mono)
Spacing: gutter 24px, card 24px, card-lg 32px, header 64px, section 64px, section-lg 80px
Radius: sm 8px, md 12px, lg 16px, full 9999px
North Star: "The Front Counter": calm, well lit, one clear next step, and someone who will tell you which counter to go to when it isn't this one.
Rules:
- The One Company Rule. Hey Markham uses the company palette.
- The Status Is Not Decoration Rule. Green and amber appear only when they report a real state (done, can't be used, needs attention), never as accents for variety.
- The No Shouting Rule. No uppercase tracked labels anywhere (the exceptions: a code a person types, such as the till page's code field, and "Solutions" in the company lock-up, both in Geist Mono).
- The Small-Sizes-Carry-Content Rule. 0.875rem is the working size for UI text: keep it at `slate-500` or darker on light surfaces (`slate-400` or lighter in dark mode) to stay at WCAG AA contrast.
- (+3 more)
Don't:
- Don't bring back the old Hey Markham look: the Counter Slate blue-grey, Merriweather headings, Source Sans 3, uppercase eyebrows or shadowed keys.
- Don't tint bands cyan; the accent is for links, marks and small badges.
- Don't drift toward a glossy AI startup look: no purple-blue gradients, glowing orbs or "magic" styling; the stage light is the only atmosphere, and only on the night stage.
- Don't borrow City of Markham colours, crest-like marks or page layouts, or anything that implies endorsement.
- Don't add shadows to keys, cards or the header.
- Don't put the AydenAIT tile beside the full word "AydenAIT"; the lock-up's first letter is the logo's own A.
- Don't add explanatory lines under headings, cards or fields, or a subtitle that restates the title (see CLAUDE.md).
Map: DESIGN.md
Map: apps/frontend/tailwind.config.ts
Map: apps/frontend/src/components/Phrases.tsx
Map: apps/frontend/src/components/PlayOnView.tsx
Full: .impeccable/design-full.md (read a section when you need its detail)
