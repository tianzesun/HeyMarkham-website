# Hey Markham Website

The website for Hey Markham, a city life assistant for Markham residents: https://heymarkham.aydenait.com

Residents say what they need, by voice or text. Hey Markham finds the answer in official City of Markham
information and shows its sources, points them to whoever handles it (including agencies that aren't the
City), and helps them get it done. When it doesn't know, it says so. It works in English, French, Mandarin
and Cantonese, in the web browser and in the iPhone and Android app.

The site explains what Hey Markham does, links to the live assistant, and hosts the app's support pages.

## What's on the site

- **Home** (`/`): what Hey Markham does, the app, how answers are checked, the roadmap and a contact
  form for municipalities and residents
- **App pages** (`/app/*`): What's new (release notes, opened from the app's Settings), support, privacy
  policy, terms of use, account deletion and the Community Journey
- **Invites** (`/i/<code>`): the page a shared invite code opens
- **Website privacy policy** (`/privacy`)

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React |
| Validation | Zod (contact form) |
| Language | TypeScript |
| Monorepo | pnpm workspaces + Turborepo |
| Hosting | Vercel, with Vercel Analytics |

## Getting started

Needs Node 24 and pnpm (version set in `packageManager` in `package.json`).

```bash
pnpm install          # at the repo root
cd apps/frontend
pnpm dev              # http://localhost:3000
```

Checks, run in `apps/frontend` (CI runs type-check, test and build on every push and pull request):

```bash
pnpm type-check       # TypeScript
pnpm lint             # ESLint
pnpm test             # FAQ matching, release notes and invite codes
pnpm build            # production build
pnpm check-sources    # every FAQ source page on markham.ca still loads (also runs weekly in GitHub Actions)
```

The contact form sends to the webhook in `CONTACT_WEBHOOK_URL`, set in Vercel's environment settings. It
is never committed; without it the form shows an error with a reference ID.

Job applications from `/careers` are emailed to the hiring inbox with the résumé and cover letter
attached, through [Resend](https://resend.com). Nothing is stored on the site. Set these in Vercel's
environment settings:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | A Resend API key with permission to send email |
| `CAREERS_FROM_EMAIL` | A sender on a domain verified in Resend, e.g. `Hey Markham Careers <careers@aydenait.com>` |
| `CAREERS_TO_EMAIL` | Where applications go; defaults to `contact@aydenait.com` |

Without the first two, the form tells applicants to email their application instead. The form's privacy
notice says applications are kept for 12 months; each email states the date to delete it by.

### Answer pages

`/answers` and `/zh/answers` publish the questions residents ask most, from the Hey Markham API's
`GET /api/answers/public`. That endpoint lists only answers a person verified against the official page.
Each page leads with the answer, then its official sources and the date it was last verified, with FAQPage
structured data and a **Get reminders in the app** link (`/get?c=seo_en` or `seo_zh`). The pages,
`/sitemap.xml` and `/llms.txt` re-read the answers hourly. Without `HEYMARKHAM_API_URL`, the list is empty.
An address keeps working when a question is reworded: the key at its end finds the answer, and the old words
redirect to the new ones.

### Merchant QR codes and campaign links

These pages count where app installs come from, without cookies or tracking. Each one passes the
channel to the store's own campaign fields. The design is in the HeyMarkham repo's
`docs/growth-measurement.md`.

| Page | What it does |
| --- | --- |
| `/m/<code>` | A merchant's QR code at the till: the shop's app-only deals (English or Chinese, from the browser's language), the store buttons, and **Open in Hey Markham** (`heymarkham://m/<code>`) |
| `/m/<code>/poster` | A till card to print: the shop's QR code with its deal, in Chinese and English, on one page |
| `/get?c=<campaign>` | For ads, posts and flyers: a phone goes straight to its store with the campaign; a computer goes to the home page |

The Play link carries the channel in its install referrer, which the app reads on first launch. The App Store
link is an App Store Connect campaign link (`pt`, `ct`), counted under App Analytics → Campaigns. Settings:

| Where | Setting | Value |
| --- | --- | --- |
| Vercel | `HEYMARKHAM_API_URL` | The Hey Markham API, e.g. `https://api.example.ca`; the merchant pages read the shop's deals from `GET /api/deals/merchant/<code>`. Without it they show the buttons only |
| Vercel | `NEXT_PUBLIC_SITE_URL` | This site's address, which the poster's QR code points at; defaults to `https://heymarkham.aydenait.com` |
| `src/lib/links.ts` | `GOOGLE_PLAY_URL`, `APP_STORE_URL` | The store listings (until then, the buttons say "Coming soon" and `/get` goes to the home page) |
| `src/lib/links.ts` | `APP_STORE_PROVIDER_TOKEN` | The `pt` from any campaign link made in App Store Connect |

## Project structure

```
HeyMarkham-website/
├── apps/
│   └── frontend/             # The Next.js site
│       ├── src/
│       │   ├── app/          # Pages, metadata, sitemap, icons and the contact form action
│       │   ├── components/   # Header, footer, contact form and other parts of the pages
│       │   ├── lib/          # FAQ answers, release notes, invite codes and links
│       │   └── styles/       # Global CSS
│       ├── public/           # App screenshots and static files
│       └── scripts/          # check-sources.ts
├── packages/
│   └── ui/                   # Shared UI components
└── website/                  # Legacy static version of the site, not deployed
```

## Keeping it accurate

- **Release notes**: add each app version at the top of `apps/frontend/src/lib/releases.ts` when it
  reaches residents, matching `CHANGELOG.md` in HeyMarkham-mobile.
- **Feature claims** on the home page must match a release note or the app and API code.
- **FAQ answers** in `apps/frontend/src/lib/faq-data.ts` each cite the official page they were checked
  against. When `check-sources` reports a moved page, re-check the answer against the new one.
- **Store links and the live assistant URL** are in `apps/frontend/src/lib/links.ts`. Store buttons show
  "Coming soon" until their URLs are filled in.

## Deployment

Vercel deploys every push to `main`. Production only goes live after the GitHub CI job passes.

---

Hey Markham is independent and isn't affiliated with the City of Markham. Built by
[Aydenait Solutions](https://www.aydenait.com).
