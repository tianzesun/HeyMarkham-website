import { Analytics } from '@vercel/analytics/next'
// The AydenAIT Solutions type system, shared with aydenait.com: Mona Sans (variable) for text and
// headings, Geist Mono for codes and figures. Self-hosted, so no request leaves for a font service.
import '@fontsource-variable/mona-sans/wght.css'
import '@fontsource-variable/geist-mono/wght.css'
import '../styles/globals.css'
import { Header } from './Header'
import { Footer } from './Footer'
import { SkipLink } from './SkipLink'
import { htmlLang, type Locale } from '../lib/i18n'

/**
 * The <html> document every page shares. Each language has its own root layout
 * (app/(en), app/zh, app/fr) that renders this with its locale, so the server HTML
 * carries the right lang for screen readers, translation tools and crawlers.
 */
export function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: theme-init.js may add the "dark" class before React hydrates
    <html lang={htmlLang[locale]} className="scroll-smooth" suppressHydrationWarning>
      {/* A plain <head> is right here: this renders the root layouts' document (app/(en), app/zh, app/fr) */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Must run before first paint to avoid a light flash in dark mode; it's tiny and same-origin (CSP 'self') */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme-init.js" />
      </head>
      <body className="font-sans relative overflow-x-hidden flex min-h-dvh flex-col">
        <SkipLink />
        <Header />
        <main id="main-content" className="pt-16 relative z-10 flex-1">
          {children}
        </main>
        <Footer />
        {/* Cookie-free visit counts; what's collected is described on the privacy page */}
        <Analytics />
      </body>
    </html>
  )
}
