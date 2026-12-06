// Run with `pnpm test` (Node's built-in test runner; Node 22.18+ strips the types)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  appStoreUrl,
  merchantChannel,
  merchantDeepLink,
  playStoreUrl,
  sanitizeChannel,
  sanitizeRefCode,
  storeFor,
} from './attribution.ts'

const PLAY = 'https://play.google.com/store/apps/details?id=com.aydenait.heymarkham'
const APPLE = 'https://apps.apple.com/ca/app/hey-markham/id123'

test('a campaign as counted: lower case letters, digits and _', () => {
  assert.equal(sanitizeChannel('Meta_ZH_Winter'), 'meta_zh_winter')
  assert.equal(sanitizeChannel('<script>'), null)
  assert.equal(sanitizeChannel('a'.repeat(41)), null)
  assert.equal(sanitizeChannel(undefined), null)
})

test('a merchant QR code as typed, and what it counts under', () => {
  assert.equal(sanitizeRefCode('demtea'), 'DEMTEA')
  assert.equal(sanitizeRefCode('dem-tea'), 'DEMTEA')
  assert.equal(sanitizeRefCode('DEM0TEA'), null)
  assert.equal(merchantChannel('DEMTEA'), 'm_demtea')
  assert.equal(merchantDeepLink('DEMTEA'), 'heymarkham://m/DEMTEA')
})

test('the Play Store link carries the channel in its install referrer', () => {
  const url = new URL(playStoreUrl(PLAY, 'm_demtea', 'merchant'))
  assert.equal(url.searchParams.get('id'), 'com.aydenait.heymarkham')
  assert.equal(url.searchParams.get('referrer'), 'utm_source=merchant&utm_medium=qr&utm_campaign=m_demtea')
  assert.equal(playStoreUrl('', 'm_demtea', 'merchant'), '')
})

test('the App Store link is a campaign link only with a provider token', () => {
  const url = new URL(appStoreUrl(APPLE, 'meta_zh_winter', '118'))
  assert.equal(url.searchParams.get('pt'), '118')
  assert.equal(url.searchParams.get('ct'), 'meta_zh_winter')
  assert.equal(appStoreUrl(APPLE, 'meta_zh_winter', ''), APPLE)
  assert.equal(appStoreUrl('', 'x', '118'), '')
})

test('which store a phone uses', () => {
  assert.equal(storeFor('Mozilla/5.0 (Linux; Android 15; Pixel 9)'), 'android')
  assert.equal(storeFor('Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X)'), 'ios')
  assert.equal(storeFor('Mozilla/5.0 (Macintosh; Intel Mac OS X 15_0)'), null)
  assert.equal(storeFor(null), null)
})

test('a merchant page in Chinese when the browser asks for it first', async () => {
  const { pickLang } = await import('./merchant-page.ts')
  assert.equal(pickLang(undefined, 'zh-CN,zh;q=0.9,en;q=0.8'), 'zh')
  assert.equal(pickLang(undefined, 'en-CA,zh;q=0.5'), 'en')
  assert.equal(pickLang('zh', 'en-CA'), 'zh')
  assert.equal(pickLang('de', null), 'en')
})

test('a merchant page from the API, leaving out malformed deals', async () => {
  const { toMerchantPage } = await import('./merchant-page.ts')
  const page = toMerchantPage({
    merchant: { name: 'Demo Bubble Tea', address: 'Unionville (demo)', demo: true },
    deals: [{ id: 'd1', badge: 'Buy 1, get 1', title: 'Any drink', ends_at: null }, { id: 'd2' }],
  })
  assert.deepEqual(page, {
    name: 'Demo Bubble Tea',
    address: 'Unionville (demo)',
    demo: true,
    deals: [{ id: 'd1', badge: 'Buy 1, get 1', title: 'Any drink', endsAt: null }],
  })
  assert.equal(toMerchantPage({ merchant: {}, deals: [] }), null)
})
