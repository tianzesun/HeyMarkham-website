// Run with `pnpm test` (Node's built-in test runner; Node 22.18+ strips the types)
import { test } from 'node:test'
import assert from 'node:assert/strict'

import { cleanKey, errorRef, keyFromHash, normalizeCode, spacedCode, toResult, usedAt } from './till.ts'

const KEY = 'DEMTEA.' + 'a'.repeat(43)

test('the key comes from the link fragment, only in the dashboard’s shape', () => {
  assert.equal(keyFromHash(`#key=${KEY}`), KEY)
  assert.equal(keyFromHash(`key=${KEY}`), KEY)
  assert.equal(keyFromHash('#key=DEMTEA.short'), null)
  assert.equal(keyFromHash('#key=../etc.' + 'a'.repeat(43)), null)
  assert.equal(keyFromHash(''), null)
  assert.equal(cleanKey(42), null)
  assert.equal(cleanKey(` ${KEY} `), KEY)
})

test('a code as typed or scanned', () => {
  assert.equal(normalizeCode(' abcd-2345 '), 'ABCD2345')
  assert.equal(normalizeCode('ab'), null)
  assert.equal(normalizeCode('x'.repeat(21)), null)
  assert.equal(spacedCode('ABCD2345'), 'ABCD 2345')
  assert.equal(spacedCode('ABCDE'), 'ABCDE')
})

const found = {
  code: 'ABCD2345',
  claimed_at: '2026-12-10T15:00:00+00:00',
  redeemed_at: null,
  ended: false,
  deal: { badge: 'BOGO', title: 'Buy one, get one' },
}

test('the API’s answers as the till shows them', () => {
  assert.deepEqual(toResult('check', 200, { merchant: { name: 'Demo Bubble Tea' } }), { kind: 'shop', name: 'Demo Bubble Tea' })
  assert.deepEqual(toResult('look', 200, found), {
    kind: 'code',
    code: { code: 'ABCD2345', badge: 'BOGO', title: 'Buy one, get one', redeemedAt: null, ended: false },
  })
  const redeemed = toResult('redeem', 200, { ...found, redeemed_at: '2026-12-11T17:00:00+00:00' })
  assert.equal(redeemed.kind, 'redeemed')
  assert.deepEqual(toResult('redeem', 409, { detail: { code: 'deal_code_used', redeemed_at: '2026-12-11T17:00:00+00:00' } }), {
    kind: 'used',
    redeemedAt: '2026-12-11T17:00:00+00:00',
  })
  assert.deepEqual(toResult('redeem', 409, { detail: { code: 'deal_ended' } }), { kind: 'ended' })
  assert.deepEqual(toResult('look', 404, {}), { kind: 'notFound' })
  assert.deepEqual(toResult('check', 401, {}), { kind: 'badKey' })
  assert.deepEqual(toResult('look', 429, {}), { kind: 'busy' })
  assert.deepEqual(toResult('look', 200, { code: 'X' }), { kind: 'error', ref: null })
  assert.deepEqual(toResult('look', 500, { detail: 'Internal server error (ref: req-1a2b)' }), { kind: 'error', ref: 'req-1a2b' })
})

test('only a plain reference is taken from an error', () => {
  assert.equal(errorRef({ detail: 'Internal server error (ref: <script>)' }), null)
  assert.equal(errorRef(null), null)
})

test('when a code was used, in Markham time', () => {
  assert.match(usedAt('2026-12-11T17:05:00+00:00', 'en'), /12:05/)
  assert.equal(usedAt('not a date', 'en'), '')
})
