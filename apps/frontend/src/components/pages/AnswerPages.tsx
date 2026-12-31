import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { shareImage } from '@/app/metadata'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'

import {
  ANSWER_TEXT,
  answerAlternates,
  answerBlocks,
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
  type AnswerPart,
  type PublicAnswer,
} from '@/lib/answers'
import { languageAlternates } from '@/lib/i18n'
import { APP_LISTED, LIVE_URL } from '@/lib/links'
import { isWinterSeason } from '@/lib/winter'

import { AppButton, PageFoot, WinterGuideLink } from './PageParts'
import { NewTabHint } from '../NewTabHint'
import { Phrases } from '../Phrases'

// The public answer pages (lib/answers.ts), shared by /answers and /zh/answers.

const SITE = 'https://heymarkham.aydenait.com'
const htmlLang = (lang: AnswerLang) => (lang === 'zh' ? 'zh-Hans' : 'en-CA')

const link =
  'text-primary-600 dark:text-primary-400 font-medium underline-offset-4 hover:underline rounded-sm'

/** The small numbered chip a citation and its source share, so [1] in the text finds 1 below */
const chip =
  'inline-flex min-w-[1.5rem] h-6 items-center justify-center rounded-md px-1.5 text-xs font-semibold tabular-nums leading-none bg-primary-100 text-primary-700 dark:bg-slate-800 dark:text-primary-200'

/** "markham.ca" from a source's address, shown under its title */
function siteOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

/**
 * A run of answer text: citations as numbered chips that jump to their source, and web addresses
 * as links that open in a new tab (only http and https, so the API's text can't make other links).
 */
function AnswerInline({ parts, label }: { parts: AnswerPart[]; label: string }) {
  return (
    <>
      {parts.map((part, j) => {
        if (part.kind === 'text') return part.text
        if (part.kind === 'cite')
          return (
            <a
              key={j}
              href={`#source-${part.n}`}
              aria-label={`${label} ${part.n}`}
              className={`${chip} align-[0.15em] hover:bg-primary-200 dark:hover:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300`}
            >
              {part.n}
            </a>
          )
        return (
          <a key={j} href={part.href} target="_blank" rel="noopener noreferrer" className={`${link} underline break-words`}>
            {part.text}
            <NewTabHint />
          </a>
        )
      })}
    </>
  )
}

/** A list in an answer: bullets, or numbers when the order matters */
function AnswerList({ ordered, children }: { ordered: boolean; children: ReactNode }) {
  const className = `space-y-2 pl-6 marker:text-slate-400 dark:marker:text-slate-500 ${ordered ? 'list-decimal marker:tabular-nums' : 'list-disc'}`
  return ordered ? <ol className={className}>{children}</ol> : <ul className={className}>{children}</ul>
}

/**
 * Questions as ruled, numbered rows (most asked first), each the whole row's link: the index and
 * the "more questions" list under an answer.
 */
function QuestionList({ answers, lang, large }: { answers: PublicAnswer[]; lang: AnswerLang; large?: boolean }) {
  return (
    <ol className="border-t border-slate-200 dark:border-slate-800">
      {answers.map((a, i) => (
        <li key={a.key} className="border-b border-slate-200 dark:border-slate-800">
          <Link
            href={answerPath(a, lang)}
            className={`group grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-3 sm:gap-x-4 ${large ? 'py-5 md:py-6' : 'py-4'} min-h-[44px] text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:focus-visible:ring-primary-300 dark:focus-visible:ring-offset-slate-950 rounded-sm`}
          >
            <span aria-hidden="true" className="text-sm font-semibold tabular-nums text-slate-500 dark:text-slate-400">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className={`${large ? 'text-lg md:text-xl' : 'text-base md:text-lg'} font-medium leading-snug text-pretty`}>
              {a.locales[lang]!.question}
            </span>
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

/** The answers that have this language, most asked first */
async function answersIn(lang: AnswerLang): Promise<PublicAnswer[]> {
  return (await fetchPublicAnswers()).filter((a) => a.locales[lang])
}

// Every answer page is prerendered (the slug routes set dynamicParams = false, so unknown slugs get
// the real 404 page in the HTML, not an empty shell). The bare key (/answers/<key>) is prerendered
// too, so key-only links keep redirecting to the worded address.
export async function answerParams(lang: AnswerLang): Promise<{ slug: string }[]> {
  return (await answersIn(lang)).flatMap((a) => {
    const slug = answerSlug(a)
    return slug === a.key ? [{ slug }] : [{ slug }, { slug: a.key }]
  })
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
      <article className="max-w-3xl mx-auto px-6 py-16 md:py-24 text-slate-700 dark:text-slate-300 leading-relaxed">
        <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight leading-[1.15] text-slate-900 dark:text-white mb-6 md:mb-8 text-balance">
          <Phrases text={t.indexTitle} lang={lang} />
        </h1>
        {isWinterSeason() && <WinterGuideLink lang={lang} />}
        {answers.length === 0 ? (
          <div className="mt-10 space-y-6">
            <p className="text-lg">{t.empty}</p>
            <AppButton href={APP_LISTED ? appLink(lang) : LIVE_URL} label={APP_LISTED ? t.askInApp : t.ask} />
          </div>
        ) : (
          <>
            <div className="mt-10 md:mt-14">
              <QuestionList answers={answers} lang={lang} large />
            </div>
            <div className="mt-10">
              <AppButton href={APP_LISTED ? appLink(lang) : LIVE_URL} label={APP_LISTED ? t.cta : t.ask} />
            </div>
          </>
        )}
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
    openGraph: { title: text.question, type: 'article', locale: lang === 'zh' ? 'zh_CN' : 'en_CA', images: [shareImage] },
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
        <p className="text-sm font-medium mb-5">
          <Link href={indexPath(lang)} className={`${link} group inline-flex items-center gap-1.5 py-3 -my-3`}>
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            />
            {t.eyebrow}
          </Link>
        </p>
        <h1 className="text-3xl md:text-[2.75rem] font-display font-semibold tracking-tight leading-[1.2] text-slate-900 dark:text-white mb-8 md:mb-10 text-balance">
          <Phrases text={text.question} lang={lang} />
        </h1>

        <div className="space-y-5 max-w-[65ch] text-lg leading-[1.7] text-slate-800 dark:text-slate-200 text-pretty">
          {answerBlocks(text.answer, text.sources.length).map((block, i) =>
            block.kind === 'paragraph' ? (
              <p key={i}>
                <AnswerInline parts={block.parts} label={t.sources} />
              </p>
            ) : (
              <AnswerList key={i} ordered={block.ordered}>
                {block.items.map((item, j) => (
                  <li key={j} className="pl-1.5">
                    <AnswerInline parts={item.parts} label={t.sources} />
                    {item.children.length > 0 && (
                      <ul className="mt-2 space-y-2 list-[circle] pl-6 marker:text-slate-400 dark:marker:text-slate-500">
                        {item.children.map((child, k) => (
                          <li key={k} className="pl-1.5">
                            <AnswerInline parts={child} label={t.sources} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </AnswerList>
            ),
          )}
        </div>

        <section aria-labelledby="sources" className="mt-12 border-t border-slate-300 dark:border-slate-700 pt-5">
          <h2 id="sources" className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">
            {t.sources}
          </h2>
          <ol className="space-y-1">
            {text.sources.map((source, i) => (
              <li
                key={source.url + i}
                id={`source-${i + 1}`}
                className="answer-source scroll-mt-24 -mx-3 px-3 py-3 rounded-lg grid grid-cols-[auto_1fr] gap-x-3 items-baseline"
              >
                <span aria-hidden="true" className={chip}>
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className={`${link} break-words`}>
                    {source.title}
                    <NewTabHint />
                  </a>
                  {siteOf(source.url) && (
                    <span className="block text-sm text-slate-500 dark:text-slate-400">{siteOf(source.url)}</span>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-10">
          <AppButton href={APP_LISTED ? appLink(lang) : LIVE_URL} label={APP_LISTED ? t.cta : t.ask} />
        </div>

        {related.length > 0 && (
          <section aria-labelledby="more" className="mt-16">
            <h2 id="more" className="text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-white mb-5 text-balance">
              {t.all}
            </h2>
            <QuestionList answers={related} lang={lang} />
          </section>
        )}

        <PageFoot>
          <time dateTime={text.verifiedAt}>{t.verified(formatDate(text.verifiedAt, lang))}</time>
          {lang === 'zh' ? '。' : '. '}
          {t.check}
        </PageFoot>
      </article>
    </div>
  )
}
