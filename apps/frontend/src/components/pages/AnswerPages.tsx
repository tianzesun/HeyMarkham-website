import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'

import {
  ANSWER_TEXT,
  answerAlternates,
  answerParagraphs,
  answerPath,
  answerSlug,
  appLink,
  faqPageJsonLd,
  fetchPublicAnswers,
  findAnswer,
  formatDate,
  indexPath,
  inlineJson,
  plainAnswer,
  shorten,
  type AnswerLang,
  type PublicAnswer,
} from '@/lib/answers'
import { languageAlternates } from '@/lib/i18n'
import { isWinterSeason } from '@/lib/winter'

import { WinterGuideLink } from './WinterPage'

// The public answer pages (lib/answers.ts), shared by /answers and /zh/answers.

const SITE = 'https://heymarkham.vercel.app'
const htmlLang = (lang: AnswerLang) => (lang === 'zh' ? 'zh-Hans' : 'en-CA')

const button =
  'inline-flex items-center justify-center rounded-xl bg-primary-600 hover:bg-primary-700 px-6 py-3 text-base font-semibold text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300'
const link = 'text-primary-600 dark:text-primary-400 font-medium hover:underline'

/** The answers that have this language, most asked first */
async function answersIn(lang: AnswerLang): Promise<PublicAnswer[]> {
  return (await fetchPublicAnswers()).filter((a) => a.locales[lang])
}

export async function answerParams(lang: AnswerLang): Promise<{ slug: string }[]> {
  return (await answersIn(lang)).map((a) => ({ slug: answerSlug(a) }))
}

export function answersIndexMetadata(lang: AnswerLang): Metadata {
  const t = ANSWER_TEXT[lang]
  const path = indexPath(lang)
  return {
    title: t.indexTitle,
    description: t.indexDescription,
    alternates: { canonical: path, languages: languageAlternates(path) },
  }
}

export async function AnswersIndexPage({ lang }: { lang: AnswerLang }) {
  const t = ANSWER_TEXT[lang]
  const answers = await answersIn(lang)
  return (
    <div className="bg-white dark:bg-slate-950" lang={htmlLang(lang)}>
      <article className="max-w-3xl mx-auto px-6 py-16 md:py-20 text-slate-700 dark:text-slate-300 leading-relaxed">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-4">{t.indexTitle}</h1>
        <p className="mb-8 text-lg">{t.indexIntro}</p>
        {isWinterSeason() && <WinterGuideLink lang={lang} />}
        {answers.length === 0 ? (
          <p className="mb-8">{t.empty}</p>
        ) : (
          <ul className="mb-10 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {answers.map((a) => (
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
        )}
        <AppCta lang={lang} />
        <p className="mt-10 text-sm">{t.disclaimer}</p>
      </article>
    </div>
  )
}

export async function answerMetadata(lang: AnswerLang, slug: string): Promise<Metadata> {
  const answer = findAnswer(await fetchPublicAnswers(), slug)
  const text = answer?.locales[lang]
  if (!answer || !text) return { title: ANSWER_TEXT[lang].indexTitle, robots: { index: false } }
  return {
    title: text.question,
    description: shorten(plainAnswer(text.answer), 155),
    alternates: { canonical: answerPath(answer, lang), languages: answerAlternates(answer) },
    openGraph: { title: text.question, type: 'article', locale: lang === 'zh' ? 'zh_CN' : 'en_CA' },
  }
}

export async function AnswerPage({ lang, slug }: { lang: AnswerLang; slug: string }) {
  const answers = await fetchPublicAnswers()
  const answer = findAnswer(answers, slug)
  const text = answer?.locales[lang]
  if (!answer || !text) notFound()
  // A reworded question has new words in its address: send the old one on
  if (slug !== answerSlug(answer)) permanentRedirect(answerPath(answer, lang))

  const t = ANSWER_TEXT[lang]
  const url = `${SITE}${answerPath(answer, lang)}`
  const related = answers.filter((a) => a.key !== answer.key && a.locales[lang]).slice(0, 5)

  return (
    <div className="bg-white dark:bg-slate-950" lang={htmlLang(lang)}>
      <script
        type="application/ld+json"
        // Escaped by inlineJson: no character in it can close the script or start markup
        dangerouslySetInnerHTML={{
          __html: inlineJson(faqPageJsonLd([{ question: text.question, answer: text.answer, url }], lang)),
        }}
      />
      <article className="max-w-3xl mx-auto px-6 py-16 md:py-20 text-slate-700 dark:text-slate-300 leading-relaxed">
        <p className="text-sm font-medium mb-2">
          <Link href={indexPath(lang)} className={link}>
            {t.eyebrow}
          </Link>
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-6">{text.question}</h1>

        <div className="space-y-4 text-lg text-slate-800 dark:text-slate-200">
          {answerParagraphs(text.answer, text.sources.length).map((parts, i) => (
            <p key={i}>
              {parts.map((part, j) =>
                part.kind === 'text' ? (
                  part.text
                ) : (
                  <sup key={j}>
                    <a href={`#source-${part.n}`} className={link}>
                      [{part.n}]
                    </a>
                  </sup>
                ),
              )}
            </p>
          ))}
        </div>

        <section className="mt-8 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 text-base">
          <h2 className="font-semibold text-slate-900 dark:text-white mb-2">{t.sources}</h2>
          <ol className="list-decimal pl-6 space-y-1">
            {text.sources.map((source, i) => (
              <li key={source.url + i} id={`source-${i + 1}`}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className={`${link} break-words`}>
                  {source.title}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm">
            <time dateTime={text.verifiedAt}>{t.verified(formatDate(text.verifiedAt, lang))}</time>
            {lang === 'zh' ? '' : ' '}
            {t.check}
          </p>
        </section>

        <div className="mt-10">
          <AppCta lang={lang} />
        </div>

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">{t.all}</h2>
            <ul className="space-y-2">
              {related.map((a) => (
                <li key={a.key}>
                  <Link href={answerPath(a, lang)} className={link}>
                    {a.locales[lang]!.question}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-10 text-sm">{t.disclaimer}</p>
      </article>
    </div>
  )
}

function AppCta({ lang }: { lang: AnswerLang }) {
  const t = ANSWER_TEXT[lang]
  return (
    <div className="rounded-2xl bg-slate-100 dark:bg-slate-900 px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <p>{t.ctaNote}</p>
      {/* A plain link: /get is a route that redirects to the visitor's store */}
      <a href={appLink(lang)} className={`${button} flex-shrink-0`}>
        {t.cta}
      </a>
    </div>
  )
}
