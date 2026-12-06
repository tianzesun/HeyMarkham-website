import { headers } from 'next/headers'
import { NextResponse, type NextRequest } from 'next/server'

import { appStoreUrl, playStoreUrl, sanitizeChannel, storeFor } from '@/lib/attribution'
import { APP_STORE_PROVIDER_TOKEN, APP_STORE_URL, GOOGLE_PLAY_URL } from '@/lib/links'

// A campaign's link (an ad, a post, a flyer): /get?c=meta_zh_winter. A phone goes straight to
// its store with the campaign in the store's own fields (lib/attribution.ts); a computer, or a
// store that isn't listed yet, goes to the home page. Nothing is stored or set here.

export async function GET(request: NextRequest) {
  const channel = sanitizeChannel(request.nextUrl.searchParams.get('c')) ?? 'campaign'
  const store = storeFor((await headers()).get('user-agent'))
  const target =
    store === 'android'
      ? playStoreUrl(GOOGLE_PLAY_URL, channel, 'campaign')
      : store === 'ios'
        ? appStoreUrl(APP_STORE_URL, channel, APP_STORE_PROVIDER_TOKEN)
        : ''
  return NextResponse.redirect(target || new URL('/', request.url), 302)
}
