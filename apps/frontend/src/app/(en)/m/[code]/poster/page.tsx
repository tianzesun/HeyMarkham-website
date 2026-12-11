import type { Metadata } from 'next'
import QRCode from 'qrcode'

import { sanitizeRefCode } from '@/lib/attribution'
import { fetchMerchantPage, MERCHANT_TEXT } from '@/lib/merchant-page'

// A card for the till, to print (staff open the admin API's `poster` link for a merchant): the
// shop's QR code, pointing at its /m/<code> page, in English and Chinese. On a page of its own
// so it prints on one sheet; the site's header and footer are hidden when printing.

export const metadata: Metadata = {
  title: 'Till card | Hey Markham',
  robots: { index: false, follow: false },
}

const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://heymarkham.aydenait.com').replace(/\/+$/, '')

export default async function MerchantPoster({ params }: { params: Promise<{ code: string }> }) {
  const code = sanitizeRefCode((await params).code)
  if (!code) {
    return <p className="max-w-xl mx-auto px-6 py-16">This isn’t a merchant code.</p>
  }
  const link = `${SITE}/m/${code}`
  const [svg, en, zh] = await Promise.all([
    QRCode.toString(link, { type: 'svg', errorCorrectionLevel: 'M', margin: 1 }),
    fetchMerchantPage(code, 'en'),
    fetchMerchantPage(code, 'zh'),
  ])
  const shopEn = en && en !== 'missing' ? en : null
  const shopZh = zh && zh !== 'missing' ? zh : null
  const deal = (shopZh ?? shopEn)?.deals[0]
  const dealEn = shopEn?.deals[0]

  return (
    <div className="bg-white min-h-screen print:min-h-0 flex items-start justify-center py-10 print:py-0">
      <style>
        {'@media print { header, footer, nav { display: none !important } main { padding-top: 0 !important } @page { margin: 12mm } }'}
      </style>
      <section className="w-[105mm] rounded-3xl border-2 border-slate-900 p-8 text-center text-slate-900">
        <p className="text-sm font-semibold tracking-wide">HEY MARKHAM</p>
        {shopEn && <p className="mt-2 text-xl font-bold">{shopZh?.name ?? shopEn.name}</p>}
        {deal && (
          <p className="mt-3 text-3xl font-extrabold">
            {deal.badge}
            {dealEn && dealEn.badge !== deal.badge && <span className="block text-xl font-bold">{dealEn.badge}</span>}
          </p>
        )}
        {/* An image of the code (an SVG file), so it prints sharp at any size */}
        {/* eslint-disable-next-line @next/next/no-img-element -- a data: URL, nothing to optimise */}
        <img
          className="mx-auto my-5 block"
          // Fixed, so the site's print styles can't stretch it off the card
          style={{ width: '60mm', height: '60mm', maxWidth: 'none' }}
          src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`}
          alt={`QR code for ${link}`}
        />
        <p className="text-lg font-bold">{MERCHANT_TEXT.zh.poster}</p>
        <p className="text-base font-semibold">{MERCHANT_TEXT.en.poster}</p>
        <p className="mt-2 text-xs text-slate-600">
          {MERCHANT_TEXT.zh.posterNote} · {MERCHANT_TEXT.en.posterNote}
        </p>
        <p className="mt-4 font-mono text-xs text-slate-500">{code}</p>
        {(shopEn ?? shopZh)?.demo && <p className="mt-2 text-xs font-semibold">DEMO · 示例</p>}
      </section>
    </div>
  )
}
