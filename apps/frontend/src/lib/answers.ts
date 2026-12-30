// Public answer pages (/answers and /zh/answers): the most asked questions whose stored answers a
// person verified against the official page, from the Hey Markham API's knowledge layer
// (GET /api/gkl/v1/markham/answers).
// Each page leads with the answer, then the official source and the date it was checked, so
// search engines and AI assistants can quote it. Nothing about the visitor is used or kept.

import { API_URL } from './links.ts'

export type AnswerLang = 'en' | 'zh'

export const ANSWER_LANGS: readonly AnswerLang[] = ['en', 'zh']

export type AnswerSource = { title: string; url: string }

export type AnswerText = {
  question: string
  answer: string
  sources: AnswerSource[]
  /** YYYY-MM-DD */
  verifiedAt: string
}

export type PublicAnswer = {
  key: string
  category: string
  locales: Partial<Record<AnswerLang, AnswerText>>
}

/** Official sites an answer may cite (the API's answer_drafts.OFFICIAL_HOSTS) */
const OFFICIAL_HOSTS = ['markham.ca', 'yrt.ca', 'markhampubliclibrary.ca', 'ontario.ca']

export function isOfficialUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false
  try {
    const url = new URL(value)
    const host = url.hostname.toLowerCase()
    return url.protocol === 'https:' && OFFICIAL_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))
  } catch {
    return false
  }
}

const text = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''
const KEY = /^[a-z0-9-]{1,50}$/
const DATE = /^\d{4}-\d{2}-\d{2}$/

function toAnswerText(raw: unknown): AnswerText | null {
  const t = raw as Record<string, unknown> | null
  if (!t || !text(t.question) || !text(t.answer) || !text(t.verified_at) || !DATE.test(t.verified_at)) return null
  if (!Array.isArray(t.sources) || t.sources.length === 0) return null
  const sources: AnswerSource[] = []
  for (const s of t.sources) {
    const source = s as Record<string, unknown> | null
    // One unofficial link and the answer isn't published: its [n] markers count every source
    if (!source || !isOfficialUrl(source.url)) return null
    sources.push({ title: text(source.title) ? source.title.trim() : source.url, url: source.url })
  }
  return { question: t.question.trim(), answer: t.answer.trim(), sources, verifiedAt: t.verified_at }
}

/** The API's answers as the pages show them; anything malformed is left out. */
export function toPublicAnswers(body: unknown): PublicAnswer[] {
  const list = (body as { answers?: unknown } | null)?.answers
  if (!Array.isArray(list)) return []
  const seen = new Set<string>()
  return list.flatMap((item) => {
    const raw = item as Record<string, unknown> | null
    if (!raw || !text(raw.key) || !KEY.test(raw.key) || seen.has(raw.key)) return []
    const rawLocales = (raw.locales ?? {}) as Record<string, unknown>
    const locales: PublicAnswer['locales'] = {}
    for (const lang of ANSWER_LANGS) {
      const found = toAnswerText(rawLocales[lang])
      if (found) locales[lang] = found
    }
    if (Object.keys(locales).length === 0) return []
    seen.add(raw.key)
    return [{ key: raw.key, category: text(raw.category) ? raw.category : 'services', locales }]
  })
}

// Where the answers are read: the knowledge layer's read API, then the route it replaces while
// an API without it is still deployed (that route goes one release after this one)
export const ANSWER_PATHS = ['/api/gkl/v1/markham/answers?limit=100', '/api/answers/public?limit=100']

/** The verified answers, most asked first; empty when the API isn't set or doesn't answer. */
export async function fetchPublicAnswers(): Promise<PublicAnswer[]> {
  if (!API_URL) return []
  for (const path of ANSWER_PATHS) {
    try {
      const response = await fetch(`${API_URL}${path}`, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      })
      // Only a missing route tries the next one: an API that is down stays down
      if (response.status === 404) continue
      if (!response.ok) return []
      return toPublicAnswers(await response.json())
    } catch {
      return []
    }
  }
  return []
}

/** A few words of the English question for the URL: "how-do-i-pay-a-parking-ticket" */
export function slugWords(question: string): string {
  const words = question
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
  let slug = ''
  for (const word of words) {
    const next = slug ? `${slug}-${word}` : word
    if (next.length > 60) break
    slug = next
  }
  return slug
}

/**
 * The page's slug, the same in both languages: English words for people and search engines, then
 * the answer's key, which is what finds it, so a reworded question keeps its address (the old
 * words redirect to the new ones).
 */
export function answerSlug(answer: PublicAnswer): string {
  const words = answer.locales.en ? slugWords(answer.locales.en.question) : ''
  return words ? `${words}-${answer.key}` : answer.key
}

export function findAnswer(answers: PublicAnswer[], slug: string): PublicAnswer | null {
  return answers.find((a) => slug === a.key || slug.endsWith(`-${a.key}`)) ?? null
}

export function answerPath(answer: PublicAnswer, lang: AnswerLang): string {
  return `${lang === 'zh' ? '/zh' : ''}/answers/${answerSlug(answer)}`
}

export function indexPath(lang: AnswerLang): string {
  return lang === 'zh' ? '/zh/answers' : '/answers'
}

/** hreflang alternates for an answer, in the languages it has (x-default: English if it has it) */
export function answerAlternates(answer: PublicAnswer): Record<string, string> {
  const alternates: Record<string, string> = {}
  if (answer.locales.en) alternates.en = answerPath(answer, 'en')
  if (answer.locales.zh) alternates['zh-Hans'] = answerPath(answer, 'zh')
  alternates['x-default'] = answerPath(answer, answer.locales.en ? 'en' : 'zh')
  return alternates
}

export type AnswerPart = { kind: 'text'; text: string } | { kind: 'cite'; n: number }

const MARKER = /\[(\d+)\]/g

/**
 * The answer as paragraphs of text and citations: "[1]" becomes a link to source 1. Markers
 * for a source that isn't listed, and markdown emphasis, are dropped.
 */
export function answerParagraphs(answer: string, sourceCount: number): AnswerPart[][] {
  return answer
    .replace(/\*\*|__/g, '')
    .split(/\n\s*\n/)
    .map((paragraph) => {
      const parts: AnswerPart[] = []
      let last = 0
      for (const match of paragraph.matchAll(MARKER)) {
        const before = paragraph.slice(last, match.index)
        if (before) parts.push({ kind: 'text', text: before })
        const n = Number(match[1])
        if (n >= 1 && n <= sourceCount) parts.push({ kind: 'cite', n })
        last = match.index + match[0].length
      }
      const rest = paragraph.slice(last)
      if (rest) parts.push({ kind: 'text', text: rest })
      return parts
    })
    .filter((parts) => parts.some((p) => p.kind === 'text' && p.text.trim()))
}

/** The answer as plain text, without citation markers (descriptions, structured data, llms.txt) */
export function plainAnswer(answer: string): string {
  return answer
    .replace(/\*\*|__/g, '')
    .replace(/\s*\[\d+\]/g, '')
    .replace(/\s+/g, ' ')
    // Chinese needs no space after its full-width punctuation
    .replace(/([。！？；：，])\s+/g, '$1')
    .trim()
}

/** At most `max` characters, cut at a word (or anywhere, for Chinese) with an ellipsis */
export function shorten(value: string, max: number): string {
  if (value.length <= max) return value
  const cut = value.slice(0, max - 1)
  const space = cut.lastIndexOf(' ')
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,.;:，。；：]+$/, '')}…`
}

/** "December 3, 2026" or "2026年12月3日" (the date as written, no time zone) */
export function formatDate(iso: string, lang: AnswerLang): string {
  const [y, m, d] = iso.split('-').map(Number)
  if (lang === 'zh') return `${y}年${m}月${d}日`
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September',
    'October', 'November', 'December']
  return `${months[m - 1]} ${d}, ${y}`
}

/** schema.org FAQPage for one or more answers in one language */
export function faqPageJsonLd(items: { question: string; answer: string; url: string }[], lang: AnswerLang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang === 'zh' ? 'zh-Hans' : 'en-CA',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      url: item.url,
      acceptedAnswer: { '@type': 'Answer', text: plainAnswer(item.answer), url: item.url },
    })),
  }
}

/**
 * JSON for a <script type="application/ld+json">, made safe to inline: every character that could
 * end the script element or start markup (< > &) and the JavaScript line separators are escaped.
 */
export function inlineJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}

/** The app link for these pages: counted as the seo_<lang> channel (lib/attribution.ts) */
export function appLink(lang: AnswerLang): string {
  return `/get?c=seo_${lang}`
}

export const ANSWER_TEXT: Record<
  AnswerLang,
  {
    indexTitle: string
    indexDescription: string
    empty: string
    eyebrow: string
    sources: string
    verified: (date: string) => string
    check: string
    cta: string
    askInApp: string
    /** The button while the app isn't in a store: opens the live assistant */
    ask: string
    all: string
  }
> = {
  en: {
    indexTitle: 'Markham questions, answered',
    indexDescription:
      'Answers to the questions Markham residents ask most, each checked against the official City of Markham page it comes from.',
    empty: 'No answers here yet.',
    eyebrow: 'Markham answers',
    sources: 'Official source',
    verified: (date) => `Last verified ${date}`,
    check: 'Checked by a person against the official page. Rules and dates can change: check the page before you act.',
    cta: 'Get pickup and tax reminders',
    askInApp: 'Ask in the app',
    ask: 'Ask Hey Markham',
    all: 'More Markham questions',
  },
  zh: {
    indexTitle: '万锦市常见问题解答',
    indexDescription: '万锦居民最常问的问题，每条答案都已对照万锦市政府的官方网页核对。',
    empty: '这里还没有答案。',
    eyebrow: '万锦问答',
    sources: '官方来源',
    verified: (date) => `最近核对：${date}`,
    check: '由工作人员对照官方网页核对。规定和日期可能会变，办事前请先查看官方网页。',
    cta: '获取收垃圾和地税提醒',
    askInApp: '在 App 里提问',
    ask: '向 Hey Markham 提问',
    all: '更多万锦问答',
  },
}
