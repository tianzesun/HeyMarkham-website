// Run with `pnpm test` (Node's built-in test runner; Node 22.18+ strips the types)
import { test } from 'node:test'
import assert from 'node:assert/strict'

import { isOfficialUrl, toPublicAnswers } from './answers.ts'
import {
  PLOW_APP,
  WINTER_RULES,
  WINTER_TEXT,
  isWinterQuestion,
  isWinterSeason,
  winterAnswers,
  winterAppLink,
  winterPath,
} from './winter.ts'

const text = (question: string) => ({
  question,
  answer: 'See the page [1].',
  sources: [{ title: 'Winter and summer parking', url: 'https://www.markham.ca/permits-licences-taxes/parking/winter-and-summer-parking' }],
  verified_at: '2026-12-03',
})

const answers = toPublicAnswers({
  answers: [
    { key: 'ab-000000000001', category: 'parking', locales: { en: text('Can I park on the street overnight in winter?'), zh: text('冬天晚上可以在街边停车吗？') } },
    { key: 'ab-000000000002', category: 'waste', locales: { en: text('What day is garbage collected?'), zh: text('哪天收垃圾？') } },
    { key: 'ab-000000000003', category: 'roads', locales: { en: text('When will my street be plowed?') } },
    { key: 'ab-000000000004', category: 'roads', locales: { zh: text('人行道的雪多久清理？') } },
  ],
})

test('winter questions are picked out in each language, most asked first', () => {
  assert.deepEqual(winterAnswers(answers, 'en').map((a) => a.key), ['ab-000000000001', 'ab-000000000003'])
  assert.deepEqual(winterAnswers(answers, 'zh').map((a) => a.key), ['ab-000000000001', 'ab-000000000004'])
  assert.equal(winterAnswers(answers, 'en', 1).length, 1)
})

test('isWinterQuestion: snow, plows, ice and winter, but not words that only contain them', () => {
  for (const q of ['Snowfall parking rules', 'Who ploughs my sidewalk?', 'Icy roads', 'Winter tires', 'windrow program'])
    assert.equal(isWinterQuestion(q, 'en'), true, q)
  for (const q of ['Where is the nice park?', 'Price of a permit', 'What day is garbage collected?'])
    assert.equal(isWinterQuestion(q, 'en'), false, q)
  assert.equal(isWinterQuestion('下雪可以停车吗', 'zh'), true)
  assert.equal(isWinterQuestion('怎样缴地产税', 'zh'), false)
})

test('every rule has both languages and cites a City page or the City’s plow app', () => {
  assert.ok(WINTER_RULES.length >= 5)
  const ids = new Set<string>()
  for (const rule of WINTER_RULES) {
    assert.ok(!ids.has(rule.id), rule.id)
    ids.add(rule.id)
    for (const lang of ['en', 'zh'] as const) {
      assert.ok(rule.title[lang] && rule.detail[lang] && rule.source.title[lang], `${rule.id} ${lang}`)
      assert.doesNotMatch(rule.detail[lang], /——|—/, 'no em dashes in copy')
    }
    assert.ok(isOfficialUrl(rule.source.url) || rule.source.url === PLOW_APP, rule.source.url)
  }
  for (const lang of ['en', 'zh'] as const) assert.ok(Object.values(WINTER_TEXT[lang]).every(Boolean))
})

test('paths and the app link the install funnel counts', () => {
  assert.equal(winterPath('en'), '/winter')
  assert.equal(winterPath('zh'), '/zh/winter')
  assert.equal(winterAppLink('zh'), '/get?c=seo_winter_zh')
  assert.match(new URL(winterAppLink('en'), 'https://x.test').searchParams.get('c')!, /^[a-z0-9_]{1,40}$/)
})

test('the season runs November 1 to April 15', () => {
  assert.equal(isWinterSeason(new Date('2026-12-06T12:00:00Z')), true)
  assert.equal(isWinterSeason(new Date('2027-04-15T12:00:00Z')), true)
  assert.equal(isWinterSeason(new Date('2027-04-16T12:00:00Z')), false)
  assert.equal(isWinterSeason(new Date('2026-07-01T12:00:00Z')), false)
  assert.equal(isWinterSeason(new Date('2026-11-01T12:00:00Z')), true)
  assert.equal(isWinterSeason(new Date('2026-10-31T12:00:00Z')), false)
})
