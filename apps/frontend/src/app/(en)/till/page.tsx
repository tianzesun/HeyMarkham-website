import type { Metadata } from 'next'
import { headers } from 'next/headers'

import { TillPage } from '@/components/pages/TillPage'
import { pickLang } from '@/lib/merchant-page'

// A shop's staff check and redeem residents' codes here, with the till link from the dashboard
// (lib/till.ts). English or Chinese, as the browser asks or ?lang=.

export const metadata: Metadata = {
  title: 'Till | Hey Markham',
  robots: { index: false, follow: false },
}

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang = pickLang((await searchParams).lang, (await headers()).get('accept-language'))
  return <TillPage lang={lang} />
}
