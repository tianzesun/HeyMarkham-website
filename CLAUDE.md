# Hey Markham website

The site is `apps/frontend` (Next.js). Run `pnpm test`, `pnpm lint` and `npx tsc --noEmit -p .` there.

## UI copy and layout

Every screen and page follows these six rules (set by the product owner, December 2026):

1. **No subtitle that restates the title.** A title stands alone; don't add a line under it that says the same thing in more words.
2. **No explanatory text under each section.** No "what this section is" lines under section headings, cards, table footers or form fields. Data under a row (a date, a count, an address, a status) is fine; prose describing the row is not.
3. **Disclaimers and "last updated" appear once, at the foot.** A disclaimer and when something was checked or updated: once per page or screen, at the bottom, never repeated per section. There is no "not affiliated with the City of Markham" notice (removed December 2026, with Hey Markham in a pilot).
4. **Buttons say what they do.** Label a button with its action ("Get snow alerts", "Check code"); never add text like "Tap the button to…" / "点击按钮即可…".
5. **Empty states are one sentence and one action button.** For example: "No deals yet." + [New deal].
6. **No ⓘ tooltips.** Leave out explanations a resident doesn't need. A note they do need (such as "rules can change: check the page before you act") goes once, in the page's foot line (rule 3).

Translations follow the same rules in every language.
