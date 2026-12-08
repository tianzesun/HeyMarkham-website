import { Source_Sans_3, Merriweather } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import '../styles/globals.css'
import { Header } from './Header'
import { Footer } from './Footer'
import { SkipLink } from './SkipLink'
import { htmlLang, type Locale } from '../lib/i18n'

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
})

const merriweather = Merriweather({
  subsets: ['latin'],
  // Only bold is used (headings)
  weight: ['700'],
  display: 'swap',
  variable: '--font-serif',
})

/**
 * The <html> document every page shares. Each language has its own root layout
 * (app/(en), app/zh, app/fr) that renders this with its locale, so the server HTML
 * carries the right lang for screen readers, translation tools and crawlers.
 */
export function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: theme-init.js may add the "dark" class before React hydrates
    <html lang={htmlLang[locale]} className={`scroll-smooth ${sourceSans.variable} ${merriweather.variable}`} suppressHydrationWarning>
      {/* A plain <head> is right here: this renders the root layouts' document (app/(en), app/zh, app/fr) */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Must run before first paint to avoid a light flash in dark mode; it's tiny and same-origin (CSP 'self') */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme-init.js" />
      </head>
      <body className="font-sans relative overflow-x-hidden">
        <SkipLink />
        <Header />
        <main id="main-content" className="pt-16 relative z-10">
          {children}
        </main>
        <Footer />
        {/* Cookie-free visit counts; what's collected is described on the privacy page */}
        <Analytics />
      </body>
    </html>
  )
}
