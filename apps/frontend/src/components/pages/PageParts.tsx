import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

import type { AnswerLang } from '@/lib/answers'
import { WINTER_TEXT, winterPath } from '@/lib/winter'

// Pieces the answer pages and the winter guide share.

const button =
  'bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 inline-flex items-center justify-center rounded-full px-6 py-3 text-base font-semibold focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300'
const link = 'text-primary-600 dark:text-primary-400 font-medium hover:underline'

/** The app's store link as a button that says what it does; /get redirects to the visitor's store */
export function AppButton({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className={button}>
      {label}
    </a>
  )
}

/** The page's one line about when it was checked */
export function PageFoot({ children }: { children: ReactNode }) {
  return (
    <footer className="mt-12 pt-4 border-t border-slate-200 dark:border-slate-800 text-sm text-pretty">
      {children}
    </footer>
  )
}

/** "Winter guide" link at the top of the answers list, while it's winter in Markham */
export function WinterGuideLink({ lang }: { lang: AnswerLang }) {
  return (
    <p className="mb-8">
      <Link href={winterPath(lang)} className={`${link} group inline-block py-3 -my-3`}>
        {WINTER_TEXT[lang].guideLink}
        <ArrowRight
          aria-hidden="true"
          className="ml-1.5 inline-block h-4 w-4 align-[-0.1875em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
        />
      </Link>
    </p>
  )
}
