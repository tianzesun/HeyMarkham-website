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

export type AnswerPart =
  | { kind: 'text'; text: string }
  | { kind: 'cite'; n: number }
  | { kind: 'link'; href: string; text: string }

export type AnswerItem = { parts: AnswerPart[]; children: AnswerPart[][] }

export type AnswerBlock =
  | { kind: 'paragraph'; parts: AnswerPart[] }
  | { kind: 'list'; ordered: boolean; items: AnswerItem[] }

const BULLET = /^([ \t]*)[*\-+•][ \t]+(.*)$/
const NUMBERED = /^([ \t]*)\d+[.)][ \t]+(.*)$/
const HEADING = /^[ \t]*#{1,6}[ \t]+(.*)$/

// One pass over a line of text, in order of precedence: a markdown link [text](url), a bare web
// address (ASCII only, so Chinese text right after it isn't swallowed), then a citation [n]
const INLINE =
  /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[A-Za-z0-9\-._~:/?#@!$&*+,;=%]+)|\[(\d+)\]/g
const TRAILING = /[.,;:!?*]+$/

/** "markham.ca/…/collection-schedules" from a web address: short enough to read, still specific */
export function shortUrl(href: string): string {
  try {
    const url = new URL(href)
    const host = url.hostname.replace(/^www\./, '')
    const segments = url.pathname.split('/').filter(Boolean)
    if (segments.length === 0) return host
    if (segments.length === 1) return `${host}/${segments[0]}`
    return `${host}/…/${segments[segments.length - 1]}`
  } catch {
    return href
  }
}

/** A line's text, citations and links. Citations for a source that isn't listed are dropped. */
function inlineParts(line: string, sourceCount: number): AnswerPart[] {
  const parts: AnswerPart[] = []
  const pushText = (text: string) => {
    if (!text) return
    const prev = parts[parts.length - 1]
    if (prev?.kind === 'text') prev.text += text
    else parts.push({ kind: 'text', text })
  }
  let last = 0
  for (const match of line.matchAll(INLINE)) {
    pushText(line.slice(last, match.index))
    let end = match.index + match[0].length
    if (match[1] !== undefined) {
      parts.push({ kind: 'link', href: match[2], text: match[1] })
    } else if (match[3] !== undefined) {
      const href = match[3].replace(TRAILING, '')
      end = match.index + href.length
      parts.push({ kind: 'link', href, text: shortUrl(href) })
    } else {
      const n = Number(match[4])
      if (n >= 1 && n <= sourceCount) parts.push({ kind: 'cite', n })
    }
    last = end
  }
  pushText(line.slice(last))
  return parts
}

// A citation alone isn't worth a paragraph or a list item: it needs words or a link beside it
const visible = (parts: AnswerPart[]) => parts.some((p) => p.kind === 'link' || (p.kind === 'text' && p.text.trim()))

/**
 * The answer as paragraphs and lists, the way its markdown means them: "[1]" becomes a link to
 * source 1, "* " and "1. " lines become lists (one level of nesting), "[text](url)" and bare web
 * addresses become links, and "#" headings become plain paragraphs. Bold markers are dropped.
 */
export function answerBlocks(answer: string, sourceCount: number): AnswerBlock[] {
  const blocks: AnswerBlock[] = []
  for (const chunk of answer.replace(/\*\*|__/g, '').split(/\n\s*\n/)) {
    let paragraph: string[] = []
    let list: { ordered: boolean; items: AnswerItem[] } | null = null
    const flushParagraph = () => {
      const parts = inlineParts(paragraph.join(' '), sourceCount)
      if (visible(parts)) blocks.push({ kind: 'paragraph', parts })
      paragraph = []
    }
    const flushList = () => {
      if (list && list.items.length > 0) blocks.push({ kind: 'list', ...list })
      list = null
    }
    for (const line of chunk.split('\n')) {
      if (!line.trim()) continue
      const item = BULLET.exec(line) ?? NUMBERED.exec(line)
      if (item) {
        flushParagraph()
        const [, indent, content] = item
        const parts = inlineParts(content.trim(), sourceCount)
        const current = list as { ordered: boolean; items: AnswerItem[] } | null
        const parent = current?.items[current.items.length - 1]
        if (indent.replace(/\t/g, '    ').length >= 2 && parent) {
          if (visible(parts)) parent.children.push(parts)
          continue
        }
        const ordered = !BULLET.test(line)
        if (current && current.ordered !== ordered) flushList()
        list ??= { ordered, items: [] }
        if (visible(parts)) list.items.push({ parts, children: [] })
        continue
      }
      const heading = HEADING.exec(line)
      if (heading) {
        flushParagraph()
        flushList()
        paragraph.push(heading[1].trim())
        flushParagraph()
        continue
      }
      flushList()
      paragraph.push(line.trim())
    }
    flushParagraph()
    flushList()
  }
  return blocks
}

/** The answer as plain text, without citation markers (descriptions, structured data, llms.txt) */
export function plainAnswer(answer: string): string {
  return answer
    .replace(/\*\*|__/g, '')
    .replace(/\[([^\]\n]+)\]\(https?:\/\/[^\s)]+\)/g, '$1')
    .replace(/^[ \t]*(?:[*\-+•]|\d+[.)]|#{1,6})[ \t]+/gm, '')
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
    verified: (date) => `Last checked by a person against the official page on ${date}`,
    check: 'Rules and dates can change: check the page before you act.',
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
    verified: (date) => `${date}由工作人员对照官方网页核对`,
    check: '规定和日期可能会变，办事前请先查看官方网页。',
    cta: '获取收垃圾和地税提醒',
    askInApp: '在 App 里提问',
    ask: '向 Hey Markham 提问',
    all: '更多万锦问答',
  },
}
