import { LIVE_URL } from '../lib/links'
import type { Locale } from '../lib/i18n'
import { NewTabHint } from './NewTabHint'

const copy: Record<Locale, { label: string; title: string; text: string; tryLive: string }> = {
  en: {
    label: 'Page not found',
    title: 'We couldn’t find that page',
    text: 'The link may be out of date. Try Hey Markham live instead.',
    tryLive: 'Try Hey Markham live',
  },
  zh: {
    label: '未找到页面',
    title: '我们找不到这个页面',
    text: '链接可能已过期。不妨直接在线体验 Hey Markham。',
    tryLive: '在线体验 Hey Markham',
  },
  fr: {
    label: 'Page introuvable',
    title: 'Nous n’avons pas trouvé cette page',
    text: 'Le lien est peut-être périmé. Essayez plutôt Hey Markham en ligne.',
    tryLive: 'Essayer Hey Markham en ligne',
  },
}

/** The 404 body, inside each language's root layout (and the global 404 for unknown URLs) */
export function NotFound({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-20 bg-white dark:bg-slate-950">
      <div className="text-center max-w-md">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3">{t.label}</p>
        <h1 className="text-3xl md:text-4xl font-display font-semibold tracking-tight text-slate-900 dark:text-white mb-4 text-balance">
          {t.title}
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">{t.text}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className="bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 px-5 py-2.5 rounded-full font-medium text-sm transition-colors">
            {t.tryLive}
            <NewTabHint />
          </a>
        </div>
      </div>
    </div>
  )
}
