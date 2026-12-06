// Run with `pnpm test` (Node's built-in test runner; Node 22.18+ strips the types)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  answerAlternates,
  answerParagraphs,
  answerPath,
  answerSlug,
  appLink,
  faqPageJsonLd,
  findAnswer,
  formatDate,
  inlineJson,
  isOfficialUrl,
  plainAnswer,
  shorten,
  slugWords,
  toPublicAnswers,
} from './answers.ts'
import { llmsText } from './llms.ts'

const CITY = 'https://www.markham.ca/neighbourhood-services/recycling-garbage'

const text = (question: string, extra: Record<string, unknown> = {}) => ({
  question,
  answer: 'Every other week [1].',
  sources: [{ title: 'Collection schedules', url: CITY }],
  verified_at: '2026-12-03',
  ...extra,
})

const body = {
  answers: [
    { key: 'ab-0123456789ab', category: 'waste', locales: { en: text('What day is garbage collected?'), zh: text('哪天收垃圾？') } },
    { key: 'faq-aaaaaaaaaaaa', category: 'parking', locales: { zh: text('怎样缴停车罚单？') } },
  ],
}

test('toPublicAnswers keeps well-formed answers in both languages', () => {
  const answers = toPublicAnswers(body)
  assert.equal(answers.length, 2)
  assert.deepEqual(Object.keys(answers[0].locales), ['en', 'zh'])
  assert.deepEqual(answers[0].locales.en, {
    question: 'What day is garbage collected?',
    answer: 'Every other week [1].',
    sources: [{ title: 'Collection schedules', url: CITY }],
    verifiedAt: '2026-12-03',
  })
})

test('toPublicAnswers drops anything malformed or unofficial', () => {
  assert.deepEqual(toPublicAnswers(null), [])
  assert.deepEqual(toPublicAnswers({ answers: 'x' }), [])
  const bad = (locale: Record<string, unknown>, key = 'ab-0123456789ab') =>
    toPublicAnswers({ answers: [{ key, category: 'waste', locales: { en: locale } }] })
  assert.deepEqual(bad(text('Q', { sources: [{ title: 'Blog', url: 'https://example.com/' }] })), [])
  assert.deepEqual(bad(text('Q', { sources: [{ title: 'Plain', url: 'http://www.markham.ca/' }] })), [])
  assert.deepEqual(bad(text('Q', { sources: [] })), [])
  assert.deepEqual(bad(text('Q', { verified_at: 'yesterday' })), [])
  assert.deepEqual(bad(text('')), [])
  assert.deepEqual(bad(text('Q'), '../etc'), [])
  // A language that doesn't check out is dropped, not the whole entry
  const mixed = toPublicAnswers({
    answers: [{ key: 'ab-1', locales: { en: text('Q'), zh: text('问', { answer: '' }) } }],
  })
  assert.deepEqual(Object.keys(mixed[0].locales), ['en'])
  assert.equal(mixed[0].category, 'services')
})

test('isOfficialUrl', () => {
  assert.equal(isOfficialUrl('https://www.markham.ca/x'), true)
  assert.equal(isOfficialUrl('https://markham.ca'), true)
  assert.equal(isOfficialUrl('https://www.yrt.ca/en/'), true)
  assert.equal(isOfficialUrl('https://notmarkham.ca/'), false)
  assert.equal(isOfficialUrl('https://markham.ca.evil.com/'), false)
  assert.equal(isOfficialUrl('javascript:alert(1)'), false)
  assert.equal(isOfficialUrl(42), false)
})

test('slugs: English words, then the key that finds the answer', () => {
  assert.equal(slugWords('What day is garbage collected?'), 'what-day-is-garbage-collected')
  assert.equal(slugWords('Où est l’hôtel de ville?'), 'ou-est-lhotel-de-ville')
  assert.equal(slugWords('哪天收垃圾？'), '')
  assert.ok(slugWords('a '.repeat(100)).length <= 60)

  const [garbage, parking] = toPublicAnswers(body)
  assert.equal(answerSlug(garbage), 'what-day-is-garbage-collected-ab-0123456789ab')
  assert.equal(answerSlug(parking), 'faq-aaaaaaaaaaaa') // Chinese only: just the key
  assert.equal(answerPath(garbage, 'en'), '/answers/what-day-is-garbage-collected-ab-0123456789ab')
  assert.equal(answerPath(garbage, 'zh'), '/zh/answers/what-day-is-garbage-collected-ab-0123456789ab')

  const answers = [garbage, parking]
  assert.equal(findAnswer(answers, 'what-day-is-garbage-collected-ab-0123456789ab'), garbage)
  assert.equal(findAnswer(answers, 'old-wording-ab-0123456789ab'), garbage)
  assert.equal(findAnswer(answers, 'faq-aaaaaaaaaaaa'), parking)
  assert.equal(findAnswer(answers, 'xab-0123456789ab'), null)
  assert.equal(findAnswer(answers, 'nothing'), null)
})

test('answerAlternates lists the languages an answer has', () => {
  const [garbage, parking] = toPublicAnswers(body)
  const slug = '/answers/what-day-is-garbage-collected-ab-0123456789ab'
  assert.deepEqual(answerAlternates(garbage), { en: slug, 'zh-Hans': `/zh${slug}`, 'x-default': slug })
  assert.deepEqual(answerAlternates(parking), {
    'zh-Hans': '/zh/answers/faq-aaaaaaaaaaaa',
    'x-default': '/zh/answers/faq-aaaaaaaaaaaa',
  })
})

test('answerParagraphs turns markers into citations', () => {
  assert.deepEqual(answerParagraphs('Pay online [1] or by **phone** [2].\n\nOr in person [9].', 2), [
    [
      { kind: 'text', text: 'Pay online ' },
      { kind: 'cite', n: 1 },
      { kind: 'text', text: ' or by phone ' },
      { kind: 'cite', n: 2 },
      { kind: 'text', text: '.' },
    ],
    [{ kind: 'text', text: 'Or in person ' }, { kind: 'text', text: '.' }],
  ])
  assert.deepEqual(answerParagraphs('[1]\n\n\nText', 1), [[{ kind: 'text', text: 'Text' }]])
})

test('plainAnswer and shorten', () => {
  assert.equal(plainAnswer('Pay **online** [1] or\nby phone [2].'), 'Pay online or by phone.')
  assert.equal(plainAnswer('请缴费 [1]。\n\n如要申诉 [1]。'), '请缴费。如要申诉。')
  assert.equal(shorten('short', 10), 'short')
  assert.equal(shorten('Garbage is collected every other week on your day', 30), 'Garbage is collected every…')
  assert.equal(shorten('垃圾隔周收集一次，具体日期请查看收集时间表', 10), '垃圾隔周收集一次…')
})

test('formatDate', () => {
  assert.equal(formatDate('2026-12-03', 'en'), 'December 3, 2026')
  assert.equal(formatDate('2026-01-15', 'zh'), '2026年1月15日')
})

test('FAQPage structured data, safe to inline', () => {
  const data = faqPageJsonLd([{ question: 'Q?', answer: 'A [1] </script><b>', url: 'https://x/a' }], 'zh')
  assert.equal(data['@type'], 'FAQPage')
  assert.equal(data.inLanguage, 'zh-Hans')
  assert.deepEqual(data.mainEntity[0].acceptedAnswer, { '@type': 'Answer', text: 'A </script><b>', url: 'https://x/a' })
  const inline = inlineJson(data)
  assert.ok(!/[<>&\u2028\u2029]/.test(inline))
  assert.deepEqual(JSON.parse(inline), data)
  assert.equal(JSON.parse(inlineJson({ s: 'a\u2028b&c' })).s, 'a\u2028b&c')
})

test('appLink counts the language as the channel', () => {
  assert.equal(appLink('zh'), '/get?c=seo_zh')
  assert.equal(appLink('en'), '/get?c=seo_en')
})

test('llms.txt lists both languages', () => {
  const out = llmsText(
    'https://site',
    [{ title: 'What [day]?', url: 'https://site/answers/a', note: 'Every\nweek.' }],
    [{ title: '哪天？', url: 'https://site/zh/answers/a', note: '' }],
  )
  assert.ok(out.startsWith('# Hey Markham\n\n> '))
  assert.ok(out.includes('\n- [What day?](https://site/answers/a): Every week.\n'))
  assert.ok(out.includes('\n- [哪天？](https://site/zh/answers/a)\n'))
  assert.ok(out.includes('## 中文问答'))
})
