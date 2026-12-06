// Where an install came from, without tracking anyone (HeyMarkham docs/growth-measurement.md).
//
// A campaign link (/get?c=meta_zh_winter) or a merchant's QR code (/m/DEMTEA) sends a phone to
// its store with the channel in the store's own campaign fields:
//   - Google Play: the install referrer, which the app reads once on first launch
//   - App Store: campaign links (pt, ct), which App Store Connect counts by campaign
// and the app's link (heymarkham://m/DEMTEA) carries it for an install that comes back to the
// page. Nothing here sets a cookie or identifies the visitor.

import { APP_SCHEME } from './invite.ts'

const CHANNEL = /^[a-z0-9_]{1,40}$/
/** A merchant's QR code, as the API makes them (no 0/O or 1/I/L) */
const REF_CODE = /^[2-9A-HJKMNP-Z]{4,12}$/

/** A campaign as counted (lower case, letters, digits and _), or null for anything else. */
export function sanitizeChannel(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const value = raw.trim().toLowerCase()
  return CHANNEL.test(value) ? value : null
}

/** A merchant's QR code from a link: any case, spaces or dashes; null if it isn't one. */
export function sanitizeRefCode(raw: unknown): string | null {
  if (typeof raw !== 'string' || raw.length > 32) return null
  const code = raw.replace(/[\s-]/g, '').toUpperCase()
  return REF_CODE.test(code) ? code : null
}

/** The channel a merchant's QR code counts under: "m_demtea" (the API's channel_for). */
export function merchantChannel(code: string): string {
  return `m_${code.toLowerCase()}`
}

/** Opens the app on that shop's deals, and tells a new install where it came from. */
export function merchantDeepLink(code: string): string {
  return `${APP_SCHEME}://m/${code}`
}

/**
 * The Play Store listing with the channel in its install referrer, which the app reads on
 * first launch. Empty while the app isn't listed (the button then says "Coming soon").
 */
export function playStoreUrl(listing: string, channel: string, source: 'merchant' | 'campaign'): string {
  if (!listing) return ''
  const referrer = `utm_source=${source}&utm_medium=${source === 'merchant' ? 'qr' : 'link'}&utm_campaign=${channel}`
  return `${listing}${listing.includes('?') ? '&' : '?'}referrer=${encodeURIComponent(referrer)}`
}

/**
 * The App Store listing as an App Store Connect campaign link: `pt` is the team's provider
 * token, `ct` the campaign (at most 40 characters). Without a provider token, the listing as is.
 */
export function appStoreUrl(listing: string, channel: string, providerToken: string): string {
  if (!listing || !providerToken) return listing
  const params = new URLSearchParams({ pt: providerToken, ct: channel.slice(0, 40), mt: '8' })
  return `${listing}${listing.includes('?') ? '&' : '?'}${params}`
}

/** Which store a phone uses, from its browser's user agent; null on a computer. */
export function storeFor(userAgent: string | null | undefined): 'android' | 'ios' | null {
  const ua = userAgent ?? ''
  if (/android/i.test(ua)) return 'android'
  if (/iphone|ipad|ipod/i.test(ua)) return 'ios'
  return null
}
