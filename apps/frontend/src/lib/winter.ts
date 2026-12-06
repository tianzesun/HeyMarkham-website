// The winter guide (/winter, /zh/winter): the City's winter rules as the app shows them in My
// Winter Markham (HeyMarkham-mobile src/i18n/my-markham.ts, checked against markham.ca in
// November 2026), each with the City page it comes from, and the verified answers about winter.
// Kept apart from the page so node --test can run it.

import type { AnswerLang, PublicAnswer } from './answers.ts'

export const WINTER_PARKING_PAGE = 'https://www.markham.ca/permits-licences-taxes/parking/winter-and-summer-parking'
export const OVERNIGHT_PAGE = 'https://www.markham.ca/permits-licences-taxes/parking/overnight-street-parking-request'
export const WINTER_ROADS_PAGE = 'https://www.markham.ca/neighbourhood-services/roads-sidewalks/winter-road-services'
export const PLOW_APP = 'https://www.aatracking.com/markham/wintermaintenance'

/** When the rules below were last checked against the City's pages */
export const WINTER_CHECKED = '2026-11'

export type WinterRule = {
  id: string
  title: Record<AnswerLang, string>
  detail: Record<AnswerLang, string>
  source: { url: string; title: Record<AnswerLang, string> }
}

const parkingPage = {
  url: WINTER_PARKING_PAGE,
  title: { en: 'Winter and summer parking', zh: '冬季和夏季停车（Winter and summer parking）' },
}
const roadsPage = {
  url: WINTER_ROADS_PAGE,
  title: { en: 'Winter road services', zh: '冬季道路服务（Winter road services）' },
}

/** The rules that matter most first, as My Winter Markham orders them */
export const WINTER_RULES: WinterRule[] = [
  {
    id: 'snow-clearing',
    title: { en: 'No street parking during snow clearing', zh: '清雪期间禁止路边停车' },
    detail: {
      en: 'Winter maintenance can start as soon as snow starts and run up to 24 hours after it ends. While it’s under way, parking isn’t allowed on either side of any City street, and overnight parking exemptions are suspended. Vehicles can be ticketed ($150) or towed.',
      zh: '开始下雪时，市政府就可能开始冬季道路维护，雪停后最长可持续 24 小时。维护期间，市内所有街道两侧都不能停车，过夜停车豁免也会暂停，违者罚款 150 元或拖车。',
    },
    source: parkingPage,
  },
  {
    id: 'overnight',
    title: { en: 'Overnight parking', zh: '夜间停车' },
    detail: {
      en: 'No parking on City streets from 2:30 to 6 AM, unless signs allow it or you have an exemption.',
      zh: '凌晨 2:30 至 6:00 禁止在市内街道停车，有标志允许或已获豁免的除外。',
    },
    source: {
      url: OVERNIGHT_PAGE,
      title: { en: 'Overnight street parking request', zh: '过夜路边停车申请（Overnight street parking request）' },
    },
  },
  {
    id: 'odd-side',
    title: { en: 'Odd-side parking', zh: '单号一侧停车' },
    detail: {
      en: 'From November 15 to April 15, when there’s no snow clearing, park on the odd-numbered side of the street only, unless signs say otherwise.',
      zh: '11 月 15 日至 4 月 15 日，没有清雪时，只能停在门牌单号一侧，另有标志的除外。',
    },
    source: roadsPage,
  },
  {
    id: 'plows',
    title: { en: 'Follow the plows', zh: '查看铲雪进度' },
    detail: {
      en: 'During a storm, the City’s Winter Maintenance App shows the progress of road and sidewalk plows.',
      zh: '暴风雪期间，市政府的冬季道路维护应用会显示道路和人行道扫雪车的进度。',
    },
    source: { url: PLOW_APP, title: { en: 'Winter Maintenance App', zh: '冬季道路维护应用（Winter Maintenance App）' } },
  },
  {
    id: 'how-long',
    title: { en: 'How long clearing takes', zh: '清雪需要多久' },
    detail: {
      en: 'Roads: within 16 hours after the snow ends. Sidewalks: up to several days.',
      zh: '道路：雪停后 16 小时内。人行道：可能需要几天。',
    },
    source: roadsPage,
  },
  {
    id: 'windrows',
    title: { en: 'Windrow clearing for seniors', zh: '长者车道口积雪清理' },
    detail: {
      en: 'Help with the snow the plow leaves at the end of your driveway, for households 60 and older.',
      zh: '为全家均年满 60 岁的住户清理扫雪车留在车道口的积雪。',
    },
    source: roadsPage,
  },
]

const WINTER_WORDS: Record<AnswerLang, RegExp> = {
  en: /\b(?:winter|snow\w*|pl(?:ow|ough)\w*|windrows?|icy|ice|de-?icing|salt(?:ing)?)\b/i,
  zh: /冬|雪|结冰|融冰|除冰/,
}

/** Whether a question is about winter, in its language */
export function isWinterQuestion(question: string, lang: AnswerLang): boolean {
  return WINTER_WORDS[lang].test(question)
}

/** The verified answers about winter in this language, most asked first (as the list is) */
export function winterAnswers(answers: PublicAnswer[], lang: AnswerLang, limit = 12): PublicAnswer[] {
  return answers.filter((a) => a.locales[lang] && isWinterQuestion(a.locales[lang]!.question, lang)).slice(0, limit)
}

/** November 1 to April 15, as the app's season (winter rules and snow alerts) */
export function isWinterSeason(now: Date = new Date()): boolean {
  const month = now.getUTCMonth() + 1
  return month >= 11 || month <= 3 || (month === 4 && now.getUTCDate() <= 15)
}

export function winterPath(lang: AnswerLang): string {
  return lang === 'zh' ? '/zh/winter' : '/winter'
}

/** The app's store link for this page, so the install funnel counts it */
export function winterAppLink(lang: AnswerLang): string {
  return `/get?c=seo_winter_${lang}`
}

export const WINTER_TEXT: Record<
  AnswerLang,
  {
    title: string
    description: string
    intro: string
    rulesTitle: string
    source: string
    checked: string
    questionsTitle: string
    cta: string
    ctaNote: string
    guideLink: string
  }
> = {
  en: {
    title: 'Winter in Markham: parking, plows and snow clearing',
    description:
      'Markham’s winter parking rules, how long snow clearing takes and where to follow the plows, each with the City of Markham page it comes from.',
    intro:
      'What Markham residents most need to know when it snows: where you can park, how long clearing takes and where to follow the plows.',
    rulesTitle: 'When it snows',
    source: 'Source:',
    checked: 'Checked against the City’s pages in November 2026. Rules can change: check the City’s page before you act.',
    questionsTitle: 'Winter questions residents ask',
    cta: 'Get snow alerts in the app',
    ctaNote: 'A notification when snow is forecast, with the parking rules, so your car isn’t ticketed or towed.',
    guideLink: 'Winter guide: parking, plows and snow clearing',
  },
  zh: {
    title: '万锦冬季指南：停车、铲雪与清雪',
    description: '万锦冬季停车规定、清雪需要多久、在哪里查看铲雪进度，每条都附万锦市政府的官方网页。',
    intro: '下雪时万锦居民最需要知道的事：哪里能停车、清雪需要多久、在哪里查看铲雪进度。',
    rulesTitle: '下雪时',
    source: '来源：',
    checked: '2026 年 11 月已对照市政府网页核对。规定可能会变，行动前请查看市政府网页。',
    questionsTitle: '居民常问的冬季问题',
    cta: '在 App 里接收下雪提醒',
    ctaNote: '预报有雪时发送通知并附上停车规定，免得被罚款或拖车。',
    guideLink: '冬季指南：停车、铲雪与清雪',
  },
}
