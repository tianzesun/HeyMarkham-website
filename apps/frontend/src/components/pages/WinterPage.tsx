import type { Metadata } from 'next'
import Link from 'next/link'

import { ANSWER_TEXT, answerPath, fetchPublicAnswers, type AnswerLang } from '@/lib/answers'
import { languageAlternates } from '@/lib/i18n'
import { WINTER_RULES, WINTER_TEXT, winterAnswers, winterAppLink, winterPath } from '@/lib/winter'

// The winter guide (lib/winter.ts), shared by /winter and /zh/winter.

const htmlLang = (lang: AnswerLang) => (lang === 'zh' ? 'zh-Hans' : 'en-CA')

const button =
  'inline-flex items-center justify-center rounded-xl bg-primary-600 hover:bg-primary-700 px-6 py-3 text-base font-semibold text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300'
const link = 'text-primary-600 dark:text-primary-400 font-medium hover:underline'

export function winterMetadata(lang: AnswerLang): Metadata {
  const t = WINTER_TEXT[lang]
  const path = winterPath(lang)
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: path, languages: languageAlternates(path) },
    openGraph: { title: t.title, description: t.description, locale: lang === 'zh' ? 'zh_CN' : 'en_CA' },
  }
}

export async function WinterPage({ lang }: { lang: AnswerLang }) {
  const t = WINTER_TEXT[lang]
  const questions = winterAnswers(await fetchPublicAnswers(), lang)

  return (
    <div className="bg-white dark:bg-slate-950" lang={htmlLang(lang)}>
      <article className="max-w-3xl mx-auto px-6 py-16 md:py-20 text-slate-700 dark:text-slate-300 leading-relaxed">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-4">{t.title}</h1>
        <p className="mb-8 text-lg">{t.intro}</p>

        <AppCta lang={lang} />

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">{t.rulesTitle}</h2>
          <ul className="space-y-4">
            {WINTER_RULES.map((rule) => (
              <li
                key={rule.id}
                id={rule.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5"
              >
                <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-1">{rule.title[lang]}</h3>
                <p className="text-slate-800 dark:text-slate-200">{rule.detail[lang]}</p>
                <p className="mt-2 text-sm">
                  {t.source}{lang === 'zh' ? '' : ' '}
                  <a href={rule.source.url} target="_blank" rel="noopener noreferrer" className={`${link} break-words`}>
                    {rule.source.title[lang]}
                  </a>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">{t.checked}</p>
        </section>

        {questions.length > 0 && (
          <section className="mt-10">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t.questionsTitle}</h2>
            <ul className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              {questions.map((a) => (
                <li key={a.key}>
                  <Link
                    href={answerPath(a, lang)}
                    className="block py-4 text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    {a.locales[lang]!.question}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-10">
          <AppCta lang={lang} />
        </div>

        <p className="mt-10 text-sm">{ANSWER_TEXT[lang].disclaimer}</p>
      </article>
    </div>
  )
}

function AppCta({ lang }: { lang: AnswerLang }) {
  const t = WINTER_TEXT[lang]
  return (
    <div className="rounded-2xl bg-slate-100 dark:bg-slate-900 px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <p>{t.ctaNote}</p>
      {/* A plain link: /get is a route that redirects to the visitor's store */}
      <a href={winterAppLink(lang)} className={`${button} flex-shrink-0`}>
        {t.cta}
      </a>
    </div>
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
