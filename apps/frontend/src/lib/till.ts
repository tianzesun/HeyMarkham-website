// The staff till page (/till): a shop's staff scan a resident's Hey Markham code, or type it,
// see the deal and redeem it once. The dashboard gives the shop a link, /till#key=<ref>.<secret>:
// the key stays in the fragment (browsers don't send it to any server), then in this browser's
// storage, and goes to the API only as the X-Till-Key header through /api/till.

export type TillLang = 'en' | 'zh'

export const TILL_KEY_STORAGE = 'heymarkham.tillKey'

const KEY_PATTERN = /^[A-Za-z0-9]{1,12}\.[A-Za-z0-9_-]{20,80}$/

/** A key as the dashboard makes it, or null. */
export function cleanKey(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const key = value.trim()
  return KEY_PATTERN.test(key) ? key : null
}

/** The key in a till link's fragment ("#key=…"), or null. */
export function keyFromHash(hash: string): string | null {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  return cleanKey(params.get('key'))
}

/** As typed or scanned at a till: spaces, dashes and case don't matter. Null unless it could be a code. */
export function normalizeCode(raw: string): string | null {
  const code = raw.toUpperCase().replace(/[^A-Z0-9]/g, '')
  return code.length >= 4 && code.length <= 20 ? code : null
}

/** "ABCD2345" → "ABCD 2345", as the app shows it. */
export function spacedCode(code: string): string {
  return code.length === 8 ? `${code.slice(0, 4)} ${code.slice(4)}` : code
}

export type TillAction = 'check' | 'look' | 'redeem'

export type TillCode = {
  code: string
  badge: string
  title: string
  redeemedAt: string | null
  ended: boolean
}

export type TillResult =
  | { kind: 'shop'; name: string }
  | { kind: 'code'; code: TillCode }
  | { kind: 'redeemed'; code: TillCode }
  | { kind: 'used'; redeemedAt: string | null }
  | { kind: 'ended' }
  | { kind: 'notFound' }
  | { kind: 'badKey' }
  | { kind: 'busy' }
  | { kind: 'noCamera' }
  | { kind: 'error'; ref: string | null }

const text = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''

function toCode(body: Record<string, unknown>): TillCode | null {
  const deal = body.deal as Record<string, unknown> | undefined
  if (!text(body.code) || !deal || !text(deal.badge) || !text(deal.title)) return null
  return {
    code: body.code,
    badge: deal.badge,
    title: deal.title,
    redeemedAt: text(body.redeemed_at) ? body.redeemed_at : null,
    ended: body.ended === true,
  }
}

/** The correlation ID in the API's generic error ("Internal server error (ref: abc123)"). */
export function errorRef(body: unknown): string | null {
  const detail = (body as { detail?: unknown } | null)?.detail
  const match = typeof detail === 'string' ? /\(ref: ([A-Za-z0-9-]{1,64})\)/.exec(detail) : null
  return match ? match[1] : null
}

/** What the till shows for the API's answer to an action. */
export function toResult(action: TillAction, status: number, body: unknown): TillResult {
  const raw = (body ?? {}) as Record<string, unknown>
  if (status === 200) {
    if (action === 'check') {
      const merchant = raw.merchant as Record<string, unknown> | undefined
      return merchant && text(merchant.name) ? { kind: 'shop', name: merchant.name } : { kind: 'error', ref: null }
    }
    const code = toCode(raw)
    if (!code) return { kind: 'error', ref: null }
    return action === 'redeem' ? { kind: 'redeemed', code } : { kind: 'code', code }
  }
  if (status === 401) return { kind: 'badKey' }
  if (status === 404) return { kind: 'notFound' }
  if (status === 429) return { kind: 'busy' }
  if (status === 409) {
    const detail = (raw.detail ?? {}) as Record<string, unknown>
    if (detail.code === 'deal_ended') return { kind: 'ended' }
    if (detail.code === 'deal_code_used') return { kind: 'used', redeemedAt: text(detail.redeemed_at) ? detail.redeemed_at : null }
  }
  return { kind: 'error', ref: errorRef(body) }
}

/** When a code was used, in Markham time. */
export function usedAt(iso: string, lang: TillLang): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-CA', {
    timeZone: 'America/Toronto',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

export const TILL_TEXT = {
  en: {
    title: 'Check a Hey Markham code',
    code: 'Code',
    check: 'Check code',
    scan: 'Scan QR code',
    stopScan: 'Stop scanning',
    redeem: 'Redeem',
    cancel: 'Cancel',
    next: 'Next customer',
    redeemed: 'Redeemed',
    used: (when: string) => (when ? `Already used on ${when}.` : 'Already used.'),
    ended: 'This deal has ended.',
    notFound: 'No such code at this shop.',
    busy: 'Too many checks. Try again in a minute.',
    error: (ref: string | null) => (ref ? `Something went wrong. Reference: ${ref}` : 'Something went wrong. Try again.'),
    noKey: 'Open this shop’s till link from Hey Markham.',
    badKey: 'This till link has been turned off.',
    noCamera: 'The camera isn’t available. Type the code instead.',
    tip: 'The resident shows a QR code and an 8-character code in the Hey Markham app. A code works once, at this shop only. A scanner that types and presses Enter works in the code box.',
    tipLabel: 'About checking codes',
    language: '中文',
  },
  zh: {
    title: '核销 Hey Markham 优惠码',
    code: '优惠码',
    check: '查询优惠码',
    scan: '扫描二维码',
    stopScan: '停止扫描',
    redeem: '确认核销',
    cancel: '取消',
    next: '下一位顾客',
    redeemed: '核销成功',
    used: (when: string) => (when ? `已于 ${when} 使用。` : '已使用。'),
    ended: '这项优惠已结束。',
    notFound: '本店没有这个优惠码。',
    busy: '查询次数过多，请一分钟后再试。',
    error: (ref: string | null) => (ref ? `出了点问题。参考编号：${ref}` : '出了点问题，请重试。'),
    noKey: '请从 Hey Markham 打开本店的核销链接。',
    badKey: '这个核销链接已停用。',
    noCamera: '无法使用摄像头，请手动输入优惠码。',
    tip: '居民会在 Hey Markham 应用中出示二维码和 8 位优惠码。每个优惠码只能在本店使用一次。扫码枪输入后按回车，也可以直接在输入框中使用。',
    tipLabel: '关于核销',
    language: 'English',
  },
} as const
