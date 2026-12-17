'use client'

import { Info } from 'lucide-react'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'

/**
 * An ⓘ that shows a short explanation in a bubble, hidden until it's tapped, hovered or focused.
 * Escape, a tap elsewhere or moving away closes it. (A click only opens it: hover and focus have
 * already opened it by then, so a toggle would shut it.)
 *
 * The bubble is always in the page, hidden while closed, and the button is always described by it:
 * a screen reader reads the explanation as soon as the ⓘ gets focus, without waiting for a re-render.
 */
export function InfoTip({ text, label }: { text: string; label: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const box = useRef<HTMLSpanElement>(null)
  const bubble = useRef<HTMLSpanElement>(null)
  const [shift, setShift] = useState(0)

  // Keep the bubble on screen: centred over the ⓘ, moved in from an edge it would cross
  useLayoutEffect(() => {
    if (!open || !bubble.current) return setShift(0)
    const rect = bubble.current.getBoundingClientRect()
    const left = rect.left - shift
    const right = rect.right - shift
    const margin = 8
    setShift(left < margin ? margin - left : right > window.innerWidth - margin ? window.innerWidth - margin - right : 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- measured once per opening
  }, [open])

  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !box.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [open])

  return (
    <span
      ref={box}
      className="relative inline-flex align-middle"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-label={label}
        aria-describedby={id}
        onClick={() => setOpen(true)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        // 24px to look at, 44px to tap: the ::before pads the hit area without moving the layout
        className="relative inline-flex h-6 w-6 before:absolute before:-inset-2.5 before:content-[''] items-center justify-center rounded-full text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300"
      >
        <Info className="h-4 w-4" aria-hidden="true" />
      </button>
      <span
        ref={bubble}
        id={id}
        role="tooltip"
        hidden={!open}
        style={{ marginLeft: shift }}
        className="absolute bottom-full left-1/2 z-20 mb-2 w-64 max-w-[80vw] -translate-x-1/2 rounded-lg bg-slate-900 px-3 py-2 text-sm leading-snug text-white shadow-lg dark:bg-slate-700"
      >
        {text}
      </span>
    </span>
  )
}
