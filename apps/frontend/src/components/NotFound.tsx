import { ArrowUpRight } from 'lucide-react'
import { LIVE_URL } from '../lib/links'
import type { Locale } from '../lib/i18n'
import { NewTabHint } from './NewTabHint'

const copy: Record<Locale, { title: string; text: string; tryLive: string }> = {
  en: {
    title: 'We couldn’t find that page',
    text: 'The link may be out of date.',
    tryLive: 'Try Hey Markham live',
  },
  zh: {
    title: '我们找不到这个页面',
    text: '链接可能已过期。',
    tryLive: '在线体验 Hey Markham',
  },
  fr: {
    title: 'Nous n’avons pas trouvé cette page',
    text: 'Le lien est peut-être périmé.',
    tryLive: 'Essayer Hey Markham en ligne',
  },
}

/** The 404 body, inside each language's root layout (and the global 404 for unknown URLs) */
export function NotFound({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-20 bg-white dark:bg-slate-950">
      <div className="text-center max-w-md">
        <h1 className="text-3xl md:text-4xl font-display font-semibold tracking-tight text-slate-900 dark:text-white mb-4 text-balance">
          {t.title}
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">{t.text}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 px-5 py-2.5 rounded-full font-medium text-sm transition-colors">
            {t.tryLive}
            <ArrowUpRight size={16} aria-hidden="true" />
            <NewTabHint />
          </a>
        </div>
      </div>
    </div>
  )
}
