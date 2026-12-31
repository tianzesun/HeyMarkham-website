# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences, given equal weight:

- **Markham residents** who want to know what Hey Markham does and whether it's worth using: in the browser right now, or by installing the iPhone or Android app. They arrive from search (the `/answers` pages), from campaign links and QR codes, or from inside the app (What's new, support, legal pages).
- **Municipal staff and officials** looking at Hey Markham as a model or a partner. They need to see how answers are sourced and checked, and how to get in touch (the home page contact form, About).

Secondary audiences, each with its own surface:

- **Merchants and their customers**: `/m/<code>` till QR pages and printable posters showing app-only deals.
- **Merchant staff**: `/till`, used at the counter to check and redeem residents' deal codes, in English or Chinese. Not indexed.
- **Residents arriving from a seasonal campaign**: `/winter` (English and Chinese), a winter landing page reached from campaign links such as `/get?c=…_winter`.
- **Job applicants**: `/careers`, where applications are emailed through Resend and nothing is stored on the site.
- **Existing app users**: `/app/*` release notes, support, privacy, terms, account deletion and the Community Journey, `/i/<code>` invites.

## Product Purpose

Hey Markham is a city life assistant for Markham residents. Residents say what they need, by voice or text. Hey Markham finds the answer in official City of Markham information and shows its sources, points them to whoever handles it (including agencies that aren't the City), and helps them get it done: reminders, reports, the next step ready to take.

The website explains what Hey Markham does, links to the live assistant, drives app installs, publishes verified answers to common questions, and hosts the app's support and legal pages. It succeeds when residents try the assistant or install the app, when municipalities get in touch, and when app users find support and release information without friction.

## Positioning

"Not a search box. An assistant." Every answer comes from official markham.ca pages and lists every page it used. When Hey Markham doesn't know, it says so instead of guessing. When something isn't run by the City (York Region, YRT, Miller Waste), it names who does and how to reach them. It knows the resident's own Markham: pickup day from their address, ward and councillors, the nearest facilities.

## Operating Context

- Residents use it for everyday City business: waste and recycling, parking, permits and renovations, property tax, recreation, business licences, winter rules, events, transit.
- The app needs an address set once for personalised answers. Reminders, photos, My Markham and reports are app-only. Anyone can ask questions in the browser.
- Reports are sent to the City from the resident's own email, with photo location data removed first.
- Public answer pages lead with the answer, then its official sources and the date it was last verified. Only answers a person has checked against the official page are published.

## Capabilities and Constraints

- Stack: Next.js 16 (App Router), React 19, Tailwind CSS 3, Lucide icons, TypeScript, pnpm + Turborepo. Hosted on Vercel and deployed from `main` after CI passes.
- Languages: the site ships English (`/`), French (`/fr`) and Chinese (`/zh`). The app also supports Cantonese.
- Light and dark themes: `public/theme-init.js` applies the saved or system theme before first paint.
- Store buttons show "Coming soon" until their URLs are filled in, in `src/lib/links.ts`.
- `website/` is a legacy static version of the site and isn't deployed.

## Brand Commitments

- **Sources shown, no guessing.** Answers cite official markham.ca pages. Saying "I don't know" is part of the product.
- **Pilot.** Hey Markham is in a pilot; the site doesn't name the partner. The site carries no "not affiliated with the City of Markham" notice (removed December 2026). Don't use City branding or claim City endorsement unless the founder confirms it.
- **Language parity.** English, French and Chinese pages carry the same content, and copy and layouts must work in all three. Known gap: French has no `/fr/answers` or `/fr/winter` pages yet; they should be added to match English and Chinese.
- **Claims match releases.** Every feature claim must match a release note in `src/lib/releases.ts` or the app and API code.
- Made by Aydenait Solutions, a Toronto-based AI company.
- Voice: plain and concrete. Specific everyday tasks ("Missed blue box pickup? Tells you it's Miller Waste now"), not abstract benefits.
- Copy is minimal. The six UI copy and layout rules in `CLAUDE.md` (set by the product owner, December 2026) are binding on every page and screen, in every language.

## Evidence on Hand

- App screenshots: `apps/frontend/public/screenshots/` (answer, events, home, inbox, my-markham, report, services, today, and card crops).
- Release history: `apps/frontend/src/lib/releases.ts`.
- FAQ answers with cited official sources: `apps/frontend/src/lib/faq-data.ts`, kept current by `pnpm check-sources`.
- Verified public answers, from the API's `GET /api/gkl/v1/markham/answers`.
- **Not on hand, so never fabricate:** testimonials, user or usage counts, municipal partners or pilots, press, ratings or benchmarks.

## Product Principles

1. **Show the source.** Trust comes from visible provenance, never from assertion.
2. **Honest limits.** Say what it doesn't do or know, and point to who does.
3. **Concrete over abstract.** Lead with the real task a resident has this week.
4. **Equal in every language.** A French or Chinese reader gets the same product, not a summary.
5. **Two readers, one truth.** Residents and municipalities see the same claims, framed for their own decisions.

## Accessibility & Inclusion

Multilingual residents, including Chinese-speaking seniors, are a core audience. The site has a skip link, light and dark themes, and content that is in place on first paint, with no scroll reveals; the one authored motion per page rests in its final state if scripts fail and is off under reduced motion. The target is WCAG 2.1 AA, which also covers Ontario's AODA requirement (WCAG 2.0 AA). Residents who use voice or Listen in the app are part of who this serves.
