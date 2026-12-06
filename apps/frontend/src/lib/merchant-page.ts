// A merchant's QR code page (/m/<code>) and its printable card (/m/<code>/poster): the shop's
// app-only deals from the Hey Markham API, in English or Chinese.

import { API_URL } from './links.ts'

export type MerchantLang = 'en' | 'zh'

export type MerchantDeal = { id: string; badge: string; title: string; endsAt: string | null }

export type MerchantPage = {
  name: string
  address: string | null
  demo: boolean
  deals: MerchantDeal[]
}

/** Chinese for a browser that asks for it first (or ?lang=zh), else English. */
export function pickLang(param: unknown, acceptLanguage: string | null | undefined): MerchantLang {
  if (param === 'zh' || param === 'en') return param
  const first = (acceptLanguage ?? '').split(',')[0]?.trim().toLowerCase() ?? ''
  return first.startsWith('zh') || first.startsWith('yue') ? 'zh' : 'en'
}

const text = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''

/** The API's answer as the page shows it, or null when it isn't one. */
export function toMerchantPage(body: unknown): MerchantPage | null {
  const raw = body as { merchant?: Record<string, unknown>; deals?: unknown[] } | null
  const merchant = raw?.merchant
  if (!merchant || !text(merchant.name) || !Array.isArray(raw?.deals)) return null
  const deals = raw.deals.flatMap((d) => {
    const deal = d as Record<string, unknown>
    return text(deal?.id) && text(deal.badge) && text(deal.title)
      ? [{ id: deal.id, badge: deal.badge, title: deal.title, endsAt: text(deal.ends_at) ? deal.ends_at : null }]
      : []
  })
  return {
    name: merchant.name,
    address: text(merchant.address) ? merchant.address : null,
    demo: merchant.demo === true,
    deals,
  }
}

/** The shop and its live deals; 'missing' when there's no such shop, null when unknown. */
export async function fetchMerchantPage(code: string, lang: MerchantLang): Promise<MerchantPage | 'missing' | null> {
  if (!API_URL) return null
  try {
    const response = await fetch(`${API_URL}/api/deals/merchant/${encodeURIComponent(code)}?lang=${lang}`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5000),
    })
    if (response.status === 404) return 'missing'
    if (!response.ok) return null
    return toMerchantPage(await response.json())
  } catch {
    return null
  }
}

export const MERCHANT_TEXT = {
  en: {
    eyebrow: 'Hey Markham app',
    title: (name: string) => `An app-only deal at ${name}`,
    titleUnknown: 'An app-only deal from a Markham business',
    intro:
      'Get it in Hey Markham, the free app for life in Markham: garbage day, road work, local events, and deals from shops near you.',
    steps: [
      'Install Hey Markham.',
      'Come back to this page and tap Open in Hey Markham.',
      'Sign in, get the deal, and show the code at the till.',
    ],
    open: 'Open in Hey Markham',
    openNote: 'Works on a phone with the app installed.',
    demo: 'A demo shop: it shows what deals will look like and can’t be used at any business.',
    missing: 'This shop’s code isn’t active any more. You can still get Hey Markham and see deals near you.',
    get: 'Get the Hey Markham app',
    getNote: 'Free. Use it as a guest, or sign in to get deals.',
    disclaimer: (name: string) =>
      `Offers from ${name}, not from the City of Markham. Hey Markham is an independent app by Aydenait Solutions, not affiliated with the City.`,
    poster: 'Scan for an app-only deal',
    posterNote: 'Get it in the free Hey Markham app',
  },
  zh: {
    eyebrow: 'Hey Markham 应用',
    title: (name: string) => `${name} 的 App 专属优惠`,
    titleUnknown: '万锦本地商家的 App 专属优惠',
    intro: '在 Hey Markham 领取。这是一款免费的万锦生活助手：垃圾收集日、道路施工、社区活动，还有附近商家的优惠。',
    steps: ['安装 Hey Markham。', '回到这个页面，点「在 Hey Markham 中打开」。', '登录后领取优惠，结账时出示优惠码。'],
    open: '在 Hey Markham 中打开',
    openNote: '需要手机上已安装 App。',
    demo: '示例商家：仅用于展示商家优惠的样子，不能在任何商家使用。',
    missing: '这家店的二维码已经停用。你仍然可以下载 Hey Markham，查看附近的优惠。',
    get: '下载 Hey Markham',
    getNote: '免费。可以游客身份使用，登录后可领取优惠。',
    disclaimer: (name: string) =>
      `优惠由 ${name} 提供，并非万锦市政府信息。Hey Markham 是 Aydenait Solutions 的独立应用，与万锦市政府无关。`,
    poster: '扫码领取 App 专属优惠',
    posterNote: '在免费的 Hey Markham App 中领取',
  },
} as const
