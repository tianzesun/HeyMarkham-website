'use client'

import { CheckCircle2, QrCode, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { InfoTip } from '@/components/InfoTip'
import {
  TILL_KEY_STORAGE,
  TILL_TEXT,
  cleanKey,
  keyFromHash,
  normalizeCode,
  spacedCode,
  toResult,
  usedAt,
  type TillAction,
  type TillLang,
  type TillResult,
} from '@/lib/till'

const button =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-semibold focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300 disabled:opacity-60'
const primary = `${button} bg-primary-600 hover:bg-primary-700 text-white`
const secondary = `${button} border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-900`

function stored(): string | null {
  try {
    return cleanKey(window.localStorage.getItem(TILL_KEY_STORAGE))
  } catch {
    return null
  }
}

function save(key: string | null) {
  try {
    if (key) window.localStorage.setItem(TILL_KEY_STORAGE, key)
    else window.localStorage.removeItem(TILL_KEY_STORAGE)
  } catch {
    // Private browsing: the link still works while the page stays open
  }
}

// The key: from the link's fragment, else this browser's storage. Null on the server.
const noSubscribe = () => () => {}
const readKey = () => keyFromHash(window.location.hash) ?? stored() ?? ''

async function call(key: string, action: TillAction, lang: TillLang, code?: string): Promise<TillResult> {
  try {
    const response = await fetch('/api/till', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Till-Key': key },
      body: JSON.stringify({ action, code, lang }),
      cache: 'no-store',
    })
    return toResult(action, response.status, await response.json().catch(() => null))
  } catch {
    return { kind: 'error', ref: null }
  }
}

export function TillPage({ lang }: { lang: TillLang }) {
  const t = TILL_TEXT[lang]
  const key = useSyncExternalStore(noSubscribe, readKey, () => null)
  const [shop, setShop] = useState<string | null>(null)
  const [revoked, setRevoked] = useState(false)
  const [result, setResult] = useState<TillResult | null>(null)
  const [busy, setBusy] = useState(false)
  const [typed, setTyped] = useState('')
  const [scanning, setScanning] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  // Keep the link's key in this browser, out of the address bar, then check it
  useEffect(() => {
    if (!key) return
    if (keyFromHash(window.location.hash)) {
      save(key)
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    let live = true
    void call(key, 'check', lang).then((found) => {
      if (!live) return
      if (found.kind === 'shop') setShop(found.name)
      else if (found.kind === 'badKey') {
        save(null)
        setRevoked(true)
      } else setResult(found)
    })
    return () => {
      live = false
    }
  }, [key, lang])

  const run = async (action: TillAction, raw: string) => {
    const code = normalizeCode(raw)
    if (!key || busy) return
    if (!code) return setResult({ kind: 'notFound' })
    setBusy(true)
    const found = await call(key, action, lang, code)
    setBusy(false)
    if (found.kind === 'badKey') {
      save(null)
      setRevoked(true)
    }
    setResult(found)
  }

  const reset = () => {
    setResult(null)
    setTyped('')
    input.current?.focus()
  }

  const other = lang === 'zh' ? 'en' : 'zh'
  const shell = (body: React.ReactNode) => (
    <div className="bg-white dark:bg-slate-950" lang={lang === 'zh' ? 'zh-Hans' : 'en'}>
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-10 md:py-14 text-slate-700 dark:text-slate-300">
        <div className="flex items-start justify-between gap-4 mb-6">
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 dark:text-white">{shop ?? t.title}</h1>
          <Link href={`/till?lang=${other}`} className="shrink-0 text-sm font-medium text-primary-700 dark:text-primary-300 underline-offset-4 hover:underline">
            {t.language}
          </Link>
        </div>
        {body}
      </div>
    </div>
  )

  if (key === null) return shell(null)
  // Before !key: a refused key is also removed from storage
  if (revoked) return shell(<p className="text-lg">{t.badKey}</p>)
  if (!key) return shell(<p className="text-lg">{t.noKey}</p>)

  const shown = result?.kind === 'code' || result?.kind === 'redeemed' ? result.code : null

  return shell(
    <>
      <form
        className="mb-6"
        onSubmit={(event) => {
          event.preventDefault()
          void run('look', typed)
        }}
      >
        <div className="mb-2 flex items-center gap-1">
          <label htmlFor="till-code" className="text-sm font-medium text-slate-900 dark:text-white">
            {t.code}
          </label>
          <InfoTip text={t.tip} label={t.tipLabel} />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="till-code"
            ref={input}
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            autoFocus
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            enterKeyHint="search"
            maxLength={24}
            placeholder="ABCD 2345"
            className="min-w-0 flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 font-mono text-xl uppercase tracking-widest text-slate-900 dark:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300"
          />
          <button type="submit" className={primary} disabled={busy || !typed.trim()}>
            {t.check}
          </button>
        </div>
      </form>

      {scanning ? (
        <Scanner
          stopLabel={t.stopScan}
          onCode={(code) => {
            setScanning(false)
            setTyped(code)
            void run('look', code)
          }}
          onFail={() => {
            setScanning(false)
            setResult({ kind: 'noCamera' })
          }}
          onStop={() => setScanning(false)}
        />
      ) : (
        !shown && (
          <button type="button" className={`${secondary} w-full mb-6`} onClick={() => setScanning(true)}>
            <QrCode aria-hidden className="h-5 w-5" />
            {t.scan}
          </button>
        )
      )}

      <div aria-live="polite">
        {shown && result?.kind === 'redeemed' && (
          <div className="rounded-2xl bg-emerald-600 text-white p-6 text-center">
            <CheckCircle2 aria-hidden className="mx-auto h-14 w-14 mb-2" />
            <p className="text-2xl font-bold">{t.redeemed}</p>
            <p className="mt-1 text-lg">{shown.badge}</p>
            <p className="mt-1 font-mono tracking-widest">{spacedCode(shown.code)}</p>
            {shown.redeemedAt && <p className="mt-1 text-sm">{usedAt(shown.redeemedAt, lang)}</p>}
            <button type="button" className={`${button} mt-5 bg-white text-emerald-800 hover:bg-emerald-50`} onClick={reset}>
              {t.next}
            </button>
          </div>
        )}

        {shown && result?.kind === 'code' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{shown.badge}</p>
            <p className="mt-1 text-lg text-slate-900 dark:text-white">{shown.title}</p>
            <p className="mt-2 font-mono text-lg tracking-widest">{spacedCode(shown.code)}</p>
            {shown.redeemedAt ? (
              <p className="mt-4 rounded-xl bg-amber-50 dark:bg-amber-950 px-4 py-3 font-semibold text-amber-900 dark:text-amber-200">
                {t.used(usedAt(shown.redeemedAt, lang))}
              </p>
            ) : shown.ended ? (
              <p className="mt-4 rounded-xl bg-slate-100 dark:bg-slate-900 px-4 py-3 font-semibold">{t.ended}</p>
            ) : null}
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              {!shown.redeemedAt && !shown.ended && (
                <button type="button" className={`${primary} flex-1`} disabled={busy} onClick={() => void run('redeem', shown.code)}>
                  {t.redeem}
                </button>
              )}
              <button type="button" className={`${secondary} flex-1`} onClick={reset}>
                {shown.redeemedAt || shown.ended ? t.next : t.cancel}
              </button>
            </div>
          </div>
        )}

        {result && !shown && result.kind !== 'shop' && (
          <div className="flex items-start justify-between gap-3 rounded-xl bg-slate-100 dark:bg-slate-900 px-4 py-3">
            <p className="font-semibold text-slate-900 dark:text-white">{message(result, t, lang)}</p>
            <button type="button" aria-label={t.cancel} onClick={reset} className="shrink-0 rounded-full p-1 hover:bg-slate-200 dark:hover:bg-slate-800">
              <X aria-hidden className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </>,
  )
}

function message(result: TillResult, t: (typeof TILL_TEXT)[TillLang], lang: TillLang): string {
  switch (result.kind) {
    case 'used':
      return t.used(result.redeemedAt ? usedAt(result.redeemedAt, lang) : '')
    case 'ended':
      return t.ended
    case 'notFound':
      return t.notFound
    case 'busy':
      return t.busy
    case 'error':
      return t.error(result.ref)
    case 'noCamera':
      return t.noCamera
    default:
      return t.error(null)
  }
}

// --- the camera ------------------------------------------------------------------------

type Detector = { detect: (source: CanvasImageSource) => Promise<{ rawValue: string }[]> }
type DetectorClass = new (options: { formats: string[] }) => Detector

/** The back camera, read a few times a second until a QR code holds a code. */
function Scanner({ stopLabel, onCode, onFail, onStop }: { stopLabel: string; onCode: (code: string) => void; onFail: () => void; onStop: () => void }) {
  const video = useRef<HTMLVideoElement>(null)
  const callbacks = useRef({ onCode, onFail })
  useEffect(() => {
    callbacks.current = { onCode, onFail }
  })

  useEffect(() => {
    let stream: MediaStream | null = null
    let timer: ReturnType<typeof setTimeout> | undefined
    let live = true

    const start = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
      } catch {
        if (live) callbacks.current.onFail()
        return
      }
      const element = video.current
      if (!live || !element) return stream.getTracks().forEach((track) => track.stop())
      element.srcObject = stream
      await element.play().catch(() => undefined)

      const Native = (window as unknown as { BarcodeDetector?: DetectorClass }).BarcodeDetector
      const detector = Native ? new Native({ formats: ['qr_code'] }) : null
      const jsQR = detector ? null : (await import('jsqr')).default
      const canvas = document.createElement('canvas')
      const context = canvas.getContext('2d', { willReadFrequently: true })

      const read = async (): Promise<string | null> => {
        if (element.readyState < 2) return null
        if (detector) return (await detector.detect(element))[0]?.rawValue ?? null
        if (!jsQR || !context) return null
        canvas.width = element.videoWidth
        canvas.height = element.videoHeight
        context.drawImage(element, 0, 0)
        const frame = context.getImageData(0, 0, canvas.width, canvas.height)
        return jsQR(frame.data, frame.width, frame.height, { inversionAttempts: 'dontInvert' })?.data ?? null
      }

      const tick = async () => {
        if (!live) return
        const value = await read().catch(() => null)
        const code = value ? normalizeCode(value) : null
        if (code && live) return callbacks.current.onCode(code)
        timer = setTimeout(tick, 200)
      }
      void tick()
    }
    void start()

    return () => {
      live = false
      clearTimeout(timer)
      stream?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  return (
    <div className="mb-6">
      <video ref={video} muted playsInline className="w-full aspect-square rounded-2xl bg-black object-cover" />
      <button type="button" className={`${secondary} w-full mt-3`} onClick={onStop}>
        {stopLabel}
      </button>
    </div>
  )
}
