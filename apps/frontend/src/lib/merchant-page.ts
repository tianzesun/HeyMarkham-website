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
    open: 'Open this deal in Hey Markham',
    openTip: 'Install Hey Markham first, then come back to this page on your phone. Sign in, get the deal and show the code at the till.',
    info: 'More information',
    demo: 'Demo shop: for show only',
    missing: 'This shop’s code isn’t active any more.',
    get: 'Get the Hey Markham app',
    poster: 'Scan for an app-only deal',
    posterNote: 'Get it in the free Hey Markham app',
  },
  zh: {
    eyebrow: 'Hey Markham 应用',
    title: (name: string) => `${name} 的 App 专属优惠`,
    titleUnknown: '万锦本地商家的 App 专属优惠',
    open: '在 Hey Markham 中打开优惠',
    openTip: '先安装 Hey Markham，再用手机回到这个页面。登录后领取优惠，结账时出示优惠码。',
    info: '更多信息',
    demo: '示例商家：仅供展示',
    missing: '这家店的二维码已经停用。',
    get: '下载 Hey Markham',
    poster: '扫码领取 App 专属优惠',
    posterNote: '在免费的 Hey Markham App 中领取',
  },
} as const
