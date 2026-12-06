import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Link from 'next/link'

import { StoreButton } from '@/components/HeroTryLive'
import { appStoreUrl, merchantChannel, merchantDeepLink, playStoreUrl, sanitizeRefCode } from '@/lib/attribution'
import { APP_STORE_PROVIDER_TOKEN, APP_STORE_URL, GOOGLE_PLAY_URL } from '@/lib/links'
import { fetchMerchantPage, MERCHANT_TEXT, pickLang } from '@/lib/merchant-page'

// Where a merchant's QR code at the till goes (the API's PUBLIC_SITE_URL/m/{ref_code}). The
// store buttons carry the shop's channel (m_<code>) so its installs are counted, and Open in
// Hey Markham (heymarkham://m/<code>) tells a new install where it came from and opens that
// shop's deals. Counts only: nothing on this page identifies the visitor.

export const metadata: Metadata = {
  title: 'An app-only deal | Hey Markham',
  description: 'Get this Markham business’s app-only deal in Hey Markham.',
  // One shop's till link: not a page for search results
  robots: { index: false, follow: false },
}

const button =
  'inline-flex items-center justify-center rounded-xl bg-primary-600 hover:bg-primary-700 px-6 py-3 text-base font-semibold text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300'

export default async function MerchantPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>
  searchParams: Promise<{ lang?: string }>
}) {
  const code = sanitizeRefCode((await params).code)
  const lang = pickLang((await searchParams).lang, (await headers()).get('accept-language'))
  const t = MERCHANT_TEXT[lang]
  const shop = code ? await fetchMerchantPage(code, lang) : 'missing'
  const known = shop && shop !== 'missing' ? shop : null
  const channel = code ? merchantChannel(code) : 'merchant'

  return (
    <div className="bg-white dark:bg-slate-950" lang={lang === 'zh' ? 'zh-Hans' : 'en'}>
      <article className="max-w-3xl mx-auto px-6 py-16 md:py-20 text-slate-700 dark:text-slate-300 leading-relaxed">
        <p className="text-sm font-medium text-primary-600 dark:text-primary-400 mb-2">{t.eyebrow}</p>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-4">
          {known ? t.title(known.name) : t.titleUnknown}
        </h1>

        {shop === 'missing' ? (
          <p className="mb-8 text-lg">{t.missing}</p>
        ) : (
          <>
            <p className="mb-8 text-lg">{t.intro}</p>

            {known && known.deals.length > 0 && (
              <ul className="mb-8 space-y-3">
                {known.deals.map((deal) => (
                  <li key={deal.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
                    <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{deal.badge}</p>
                    <p className="text-slate-900 dark:text-white">{deal.title}</p>
                  </li>
                ))}
              </ul>
            )}
            {known?.demo && (
              <p className="mb-8 rounded-xl bg-slate-100 dark:bg-slate-900 p-4 text-sm">{t.demo}</p>
            )}

            <ol className="mb-8 list-decimal pl-6 space-y-1">
              {t.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            {code && (
              <>
                <a href={merchantDeepLink(code)} className={button}>
                  {t.open}
                </a>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{t.openNote}</p>
              </>
            )}
          </>
        )}

        {/* Dark, because the store buttons are styled for a dark background, as on the home page */}
        <div className="mt-10 rounded-2xl bg-slate-900 border border-slate-800 px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h2 className="text-xl font-semibold text-white mb-1">{t.get}</h2>
            <p className="text-sm text-slate-400">{t.getNote}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 flex-shrink-0">
            <StoreButton href={playStoreUrl(GOOGLE_PLAY_URL, channel, 'merchant')} store="Google Play" lead="Get it on" />
            <StoreButton
              href={appStoreUrl(APP_STORE_URL, channel, APP_STORE_PROVIDER_TOKEN)}
              store="the App Store"
              lead="Download on"
            />
          </div>
        </div>

        <p className="mt-10 text-sm">{t.disclaimer(known?.name ?? 'the business')}</p>
        <p className="mt-6">
          <Link href="/" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">
            &larr; Hey Markham
          </Link>
        </p>
      </article>
    </div>
  )
}
