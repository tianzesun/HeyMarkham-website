import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { shareImage } from '@/app/metadata'
import { answerPath, fetchPublicAnswers, type AnswerLang, type PublicAnswer } from '@/lib/answers'
import { languageAlternates } from '@/lib/i18n'
import { APP_LISTED, LIVE_URL } from '@/lib/links'
import { WINTER_RULES, WINTER_TEXT, winterAnswers, winterAppLink, winterPath, type WinterRule } from '@/lib/winter'

import { AppButton, PageFoot } from './PageParts'
import { NewTabHint } from '../NewTabHint'
import { Phrases } from '../Phrases'

// The winter guide (lib/winter.ts), shared by /winter and /zh/winter.

const htmlLang = (lang: AnswerLang) => (lang === 'zh' ? 'zh-Hans' : 'en-CA')

const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:focus-visible:ring-primary-300 dark:focus-visible:ring-offset-slate-950 rounded-sm'

const index = (i: number) => String(i + 1).padStart(2, '0')

/** "Winter in Markham" and "parking, plows and snow clearing": the title split at its colon */
function splitTitle(title: string): [string, string] | null {
  const match = /^(.+?[:：])\s*(.+)$/u.exec(title)
  return match ? [match[1], match[2]] : null
}

/** A rule's City page, on its own line under the rule, as a 44px link */
function RuleSource({ rule, lang }: { rule: WinterRule; lang: AnswerLang }) {
  const t = WINTER_TEXT[lang]
  return (
    <a
      href={rule.source.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.source} ${rule.source.title[lang]}`}
      className={`mt-1 inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-300 underline-offset-4 hover:underline ${focusRing}`}
    >
      {rule.source.title[lang].replace(/（.*）$/, '')}
      <span aria-hidden="true">↗</span>
      <NewTabHint />
    </a>
  )
}

/**
 * The rules, most important first. The first one leads on a neutral band panel (slate-100) at lead size;
 * the rest follow as ruled, numbered rows. Each rule keeps its id, so the app can link to it.
 */
function RuleList({ lang }: { lang: AnswerLang }) {
  const [lead, ...rest] = WINTER_RULES
  return (
    <ol>
      <li
        id={lead.id}
        className="scroll-mt-24 rounded-2xl bg-slate-100 dark:bg-slate-900 px-4 py-6 sm:p-6 md:p-8 grid grid-cols-[2.25rem_1fr] gap-x-3 sm:gap-x-4"
      >
        <span aria-hidden="true" className="pt-1.5 text-sm font-semibold tabular-nums text-primary-700 dark:text-primary-200">
          {index(0)}
        </span>
        <div>
          <h3 className="text-2xl md:text-[1.75rem] font-display font-semibold tracking-tight leading-snug text-slate-900 dark:text-white">
            <Phrases text={lead.title[lang]} lang={lang} />
          </h3>
          <p className="mt-3 max-w-[68ch] text-lg md:text-xl leading-relaxed text-slate-800 dark:text-slate-200">
            {lead.detail[lang]}
          </p>
          <RuleSource rule={lead} lang={lang} />
        </div>
      </li>
      {rest.map((rule, i) => (
        <li
          key={rule.id}
          id={rule.id}
          className="scroll-mt-24 grid grid-cols-[2.25rem_1fr] gap-x-3 sm:gap-x-4 border-b border-slate-200 dark:border-slate-800 py-6 px-4 sm:px-6 md:px-8 target:bg-slate-100 dark:target:bg-slate-900"
        >
          <span aria-hidden="true" className="pt-0.5 text-sm font-semibold tabular-nums text-slate-500 dark:text-slate-400">
            {index(i + 1)}
          </span>
          <div>
            <h3 className="text-lg md:text-xl font-display font-semibold tracking-tight leading-snug text-slate-900 dark:text-white">
              <Phrases text={rule.title[lang]} lang={lang} />
            </h3>
            <p className="mt-2 max-w-[68ch] text-slate-800 dark:text-slate-200">{rule.detail[lang]}</p>
            <RuleSource rule={rule} lang={lang} />
          </div>
        </li>
      ))}
    </ol>
  )
}

/** The winter questions as ruled, numbered rows, each the whole row's link */
function QuestionList({ questions, lang }: { questions: PublicAnswer[]; lang: AnswerLang }) {
  return (
    <ol className="border-t border-slate-200 dark:border-slate-800">
      {questions.map((a, i) => (
        <li key={a.key} className="border-b border-slate-200 dark:border-slate-800">
          <Link
            href={answerPath(a, lang)}
            className={`group grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-3 sm:gap-x-4 py-4 min-h-[44px] text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-300 ${focusRing}`}
          >
            <span aria-hidden="true" className="text-sm font-semibold tabular-nums text-slate-500 dark:text-slate-400">
              {index(i)}
            </span>
            <span className="text-base md:text-lg font-medium leading-snug text-pretty">{a.locales[lang]!.question}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 self-center text-slate-400 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:text-primary-600 dark:group-hover:text-primary-300 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            />
          </Link>
        </li>
      ))}
    </ol>
  )
}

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
  const title = splitTitle(t.title)

  return (
    <div className="bg-white dark:bg-slate-950" lang={htmlLang(lang)}>
      <article className="max-w-3xl mx-auto px-6 py-16 md:py-24 text-slate-700 dark:text-slate-300 leading-relaxed">
        <header className="pb-10 md:pb-12 border-b border-slate-200 dark:border-slate-800">
          <h1
            className={`text-4xl md:text-5xl font-display font-semibold tracking-tight text-slate-900 dark:text-white ${lang === 'zh' ? 'leading-[1.25]' : 'leading-[1.15]'}`}
          >
            {title ? (
              <>
                <span className="block text-balance">
                  <Phrases text={title[0]} lang={lang} />
                </span>{' '}
                <span className="block mt-1 text-balance text-primary-600 dark:text-primary-300">
                  <Phrases text={title[1]} lang={lang} />
                </span>
              </>
            ) : (
              <Phrases text={t.title} lang={lang} />
            )}
          </h1>
          <div className="mt-8">
            <AppButton href={APP_LISTED ? winterAppLink(lang) : LIVE_URL} label={APP_LISTED ? t.cta : t.ask} />
          </div>
        </header>

        <section className="mt-12 md:mt-16" aria-labelledby="winter-rules">
          <h2 id="winter-rules" className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-slate-900 dark:text-white mb-6">
            {t.rulesTitle}
          </h2>
          <RuleList lang={lang} />
        </section>

        {questions.length > 0 && (
          <section className="mt-14 md:mt-20" aria-labelledby="winter-questions">
            <h2
              id="winter-questions"
              className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-slate-900 dark:text-white mb-6"
            >
              <Phrases text={t.questionsTitle} lang={lang} />
            </h2>
            <QuestionList questions={questions} lang={lang} />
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
