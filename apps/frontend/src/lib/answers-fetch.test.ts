// Run with `pnpm test` (Node's built-in test runner; Node 22.18+ strips the types)
import { afterEach, test } from 'node:test'
import assert from 'node:assert/strict'

process.env.HEYMARKHAM_API_URL = 'https://api.example.org/hm/'
const { fetchPublicAnswers } = await import('./answers.ts')

const ANSWER = {
  key: 'ab-aaaaaaaaaaaa',
  category: 'waste',
  locales: {
    en: {
      question: 'What day is garbage collected?',
      answer: 'Every other week.',
      sources: [{ title: 'Collection schedules', url: 'https://www.markham.ca/garbage' }],
      verified_at: '2026-12-03',
    },
  },
}

const realFetch = globalThis.fetch
afterEach(() => {
  globalThis.fetch = realFetch
})

function serve(byPath: Record<string, number>) {
  const asked: string[] = []
  globalThis.fetch = (async (url: string) => {
    asked.push(url)
    const status = byPath[new URL(url).pathname] ?? 404
    return new Response(JSON.stringify({ answers: [ANSWER] }), { status })
  }) as typeof fetch
  return asked
}

test('the answers come from the knowledge layer', async () => {
  const asked = serve({ '/hm/api/gkl/v1/markham/answers': 200 })
  const found = await fetchPublicAnswers()
  assert.equal(found.length, 1)
  assert.deepEqual(asked, ['https://api.example.org/hm/api/gkl/v1/markham/answers?limit=100'])
})

test('an API without the read API is read on the old route', async () => {
  const asked = serve({ '/hm/api/answers/public': 200 })
  assert.equal((await fetchPublicAnswers()).length, 1)
  assert.equal(asked.length, 2)
})

test('an API that is down is not asked twice', async () => {
  const asked = serve({ '/hm/api/gkl/v1/markham/answers': 503, '/hm/api/answers/public': 200 })
  assert.deepEqual(await fetchPublicAnswers(), [])
  assert.equal(asked.length, 1)
})
