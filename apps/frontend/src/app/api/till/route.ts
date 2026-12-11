import { NextResponse, type NextRequest } from 'next/server'

import { API_URL } from '@/lib/links'
import { cleanKey, normalizeCode, type TillAction } from '@/lib/till'

// The till page's requests, passed on to the Hey Markham API (whose address only this server
// knows). The key arrives and leaves as the X-Till-Key header and is never logged or stored here.

const ACTIONS: readonly TillAction[] = ['check', 'look', 'redeem']

const answer = (status: number, body: unknown) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

export async function POST(request: NextRequest) {
  const key = cleanKey(request.headers.get('x-till-key'))
  if (!key) return answer(401, { detail: 'This till link isn’t valid' })
  if (!API_URL) return answer(503, { detail: 'Unavailable' })

  const body = (await request.json().catch(() => null)) as { action?: unknown; code?: unknown; lang?: unknown } | null
  const action = ACTIONS.find((a) => a === body?.action)
  if (!action) return answer(400, { detail: 'Unknown action' })
  const lang = body?.lang === 'zh' ? 'zh' : 'en'
  const code = typeof body?.code === 'string' ? normalizeCode(body.code) : null
  if (action !== 'check' && !code) return answer(404, { detail: 'No such code' })

  const url =
    action === 'check'
      ? `${API_URL}/api/deals/till`
      : action === 'look'
        ? `${API_URL}/api/deals/till/codes/${encodeURIComponent(code!)}?lang=${lang}`
        : `${API_URL}/api/deals/till/redeem?lang=${lang}`
  try {
    const response = await fetch(url, {
      method: action === 'redeem' ? 'POST' : 'GET',
      headers: { 'X-Till-Key': key, ...(action === 'redeem' ? { 'Content-Type': 'application/json' } : {}) },
      body: action === 'redeem' ? JSON.stringify({ code }) : undefined,
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })
    return answer(response.status, await response.json().catch(() => ({})))
  } catch {
    return answer(502, { detail: 'Unavailable' })
  }
}
