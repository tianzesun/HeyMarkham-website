import type { Metadata } from 'next'
import { shareImage } from '@/app/metadata'
import Link from 'next/link'

import { answerPath, fetchPublicAnswers, type AnswerLang } from '@/lib/answers'
import { languageAlternates } from '@/lib/i18n'
import { WINTER_RULES, WINTER_TEXT, winterAnswers, winterAppLink, winterPath } from '@/lib/winter'

import { AppButton, PageFoot } from './PageParts'
import { NewTabHint } from '../NewTabHint'
import { Phrases } from '../Phrases'

// The winter guide (lib/winter.ts), shared by /winter and /zh/winter.

const htmlLang = (lang: AnswerLang) => (lang === 'zh' ? 'zh-Hans' : 'en-CA')

const link = 'text-primary-600 dark:text-primary-400 font-medium hover:underline'

export function winterMetadata(lang: AnswerLang): Metadata {
  const t = WINTER_TEXT[lang]
  const path = winterPath(lang)
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: path, languages: languageAlternates(path) },
    openGraph: { title: t.title, description: t.description, locale: lang === 'zh' ? 'zh_CN' : 'en_CA', images: [shareImage] },
  }
}

export async function WinterPage({ lang }: { lang: AnswerLang }) {
  const t = WINTER_TEXT[lang]
  const questions = winterAnswers(await fetchPublicAnswers(), lang)

  return (
    <div className="bg-white dark:bg-slate-950" lang={htmlLang(lang)}>
      <article className="max-w-3xl mx-auto px-6 py-16 md:py-20 text-slate-700 dark:text-slate-300 leading-relaxed">
        <h1 className="text-3xl md:text-4xl leading-tight font-serif font-bold text-slate-900 dark:text-white mb-6">
          <Phrases text={t.title} lang={lang} />
        </h1>
        <AppButton href={winterAppLink(lang)} label={t.cta} />

        <section className="mt-10">
          <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-4">{t.rulesTitle}</h2>
          <ul className="space-y-4">
            {WINTER_RULES.map((rule) => (
              <li
                key={rule.id}
                id={rule.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5"
              >
                <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-1">{rule.title[lang]}</h3>
                <p className="max-w-[68ch] text-slate-800 dark:text-slate-200">
                  {rule.detail[lang]}{' '}
                  <a
                    href={rule.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.source} ${rule.source.title[lang]}`}
                    className={`${link} text-sm whitespace-nowrap`}
                  >
                    {rule.source.title[lang].replace(/（.*）$/, '')} ↗
                    <NewTabHint />
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </section>

        {questions.length > 0 && (
          <section className="mt-10">
            <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-3">{t.questionsTitle}</h2>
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

        <PageFoot>
          {t.checked}
          {lang === 'zh' ? '。' : '. '}
          {t.check}
        </PageFoot>
      </article>
    </div>
  )
}
