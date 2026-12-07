import Link from 'next/link'
import type { ReactNode } from 'react'

import { InfoTip } from '@/components/InfoTip'
import type { AnswerLang } from '@/lib/answers'
import { WINTER_TEXT, winterPath } from '@/lib/winter'

// Pieces the answer pages and the winter guide share.

const button =
  'inline-flex items-center justify-center rounded-xl bg-primary-600 hover:bg-primary-700 px-6 py-3 text-base font-semibold text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300'
const link = 'text-primary-600 dark:text-primary-400 font-medium hover:underline'

/** The app's store link as a button that says what it does; /get redirects to the visitor's store */
export function AppButton({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className={button}>
      {label}
    </a>
  )
}

/** The page's one line about when it was checked, with why in an ⓘ */
export function PageFoot({ children, info, tip }: { children: ReactNode; info: string; tip: string }) {
  return (
    <footer className="mt-12 pt-4 border-t border-slate-200 dark:border-slate-800 text-sm flex items-center gap-1">
      {children}
      <InfoTip label={info} text={tip} />
    </footer>
  )
}

/** "Winter guide" link at the top of the answers list, while it's winter in Markham */
export function WinterGuideLink({ lang }: { lang: AnswerLang }) {
  return (
    <p className="mb-8">
      <Link href={winterPath(lang)} className={link}>
        {WINTER_TEXT[lang].guideLink} →
      </Link>
    </p>
  )
}
