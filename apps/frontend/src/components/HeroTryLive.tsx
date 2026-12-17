import { ArrowUpRight, Smartphone } from 'lucide-react'
import Image from 'next/image'

import { APP_STORE_URL, GOOGLE_PLAY_URL, LIVE_URL } from '../lib/links'

import { quote, type Locale } from '../lib/i18n'
import { InfoTip } from './InfoTip'
import { NewTabHint } from './NewTabHint'

const copy: Record<Locale, {
  badge: string
  titleLead: string
  titleRest: string
  intro: string
  examplesLabel: string
  examples: string[]
  tryLive: string
  tryLiveNote: string
  infoLabel: string
  getApp: string
  googlePlayLead: string
  appStoreLead: string
  appStore: string
  comingSoon: string
  answerAlt: string
}> = {
  en: {
    badge: 'Now live for Markham residents',
    titleLead: 'Say what you need.',
    titleRest: 'Hey Markham handles the city part.',
    intro:
      'Your city life assistant for Markham. Ask in your own words, by voice or text. It finds the answer in official City information, points you to whoever handles it, and helps you get it done. If it doesn’t know, it says so.',
    examplesLabel: 'Things you can ask',
    // One from each everyday job: pickup, a repair, a permit, a referral, your own ward
    examples: [
      'When is my next garbage pickup?',
      'There’s a pothole on my street',
      'Do I need a permit for a deck?',
      'Who do I call about a missed blue box?',
      'Who is my councillor?',
    ],
    tryLive: 'Try Hey Markham live',
    tryLiveNote: 'Opens the assistant in a new tab. No account needed.',
    infoLabel: 'More information',
    getApp: 'Get the app: ask by voice, in English, French, Mandarin or Cantonese',
    googlePlayLead: 'Get it on',
    appStoreLead: 'Download on',
    appStore: 'the App Store',
    comingSoon: 'Coming soon to',
    answerAlt: 'The Hey Markham app answering “When is yard waste picked up?”, with five official markham.ca sources',
  },
  zh: {
    badge: '现已面向万锦市居民开放',
    titleLead: '说出您的需要。',
    titleRest: '市政的事，交给 Hey Markham。',
    intro:
      '您的万锦市城市生活助手。用您自己的话提问，语音或文字都可以。它从万锦市官方信息中找到答案，告诉您该找哪个部门或机构，并帮您把事情办好。不知道的，它会直接告诉您。',
    examplesLabel: '您可以这样问',
    examples: [
      '下次收垃圾是哪天？',
      '我家街上有个坑洼',
      '建露台需要许可证吗？',
      '蓝色回收箱漏收了，该打给谁？',
      '我的市议员是谁？',
    ],
    tryLive: '在线体验 Hey Markham',
    tryLiveNote: '在新标签页中打开助手，无需注册账户。',
    infoLabel: '更多信息',
    getApp: '下载应用：支持语音提问，可使用英语、法语、普通话或粤语',
    googlePlayLead: '立即下载',
    appStoreLead: '前往下载',
    appStore: 'App Store',
    comingSoon: '即将登陆',
    answerAlt: 'Hey Markham 应用回答“庭院垃圾什么时候收？”，并附上五个 markham.ca 官方来源',
  },
  fr: {
    badge: 'Maintenant offert aux résidents de Markham',
    titleLead: 'Dites ce dont vous avez besoin.',
    titleRest: 'Hey Markham s’occupe du côté municipal.',
    intro:
      'Votre assistant de vie urbaine à Markham. Posez vos questions dans vos propres mots, à voix haute ou par écrit. Il trouve la réponse dans l’information officielle de la Ville, vous indique qui s’en occupe et vous aide à passer à l’action. S’il ne sait pas, il vous le dit.',
    examplesLabel: 'Exemples de questions',
    examples: [
      'Quand a lieu ma prochaine collecte des ordures?',
      'Il y a un nid-de-poule dans ma rue',
      'Me faut-il un permis pour une terrasse?',
      'Qui appeler pour un bac bleu oublié?',
      'Qui est mon conseiller municipal?',
    ],
    tryLive: 'Essayer Hey Markham en ligne',
    tryLiveNote: 'Ouvre l’assistant dans un nouvel onglet. Aucun compte requis.',
    infoLabel: 'Plus d’information',
    getApp: 'Téléchargez l’application\u00a0: posez vos questions à voix haute, en anglais, en français, en mandarin ou en cantonais',
    googlePlayLead: 'Disponible sur',
    appStoreLead: 'Télécharger dans',
    appStore: 'l’App Store',
    comingSoon: 'Bientôt sur',
    answerAlt: 'L’application Hey Markham répond à «\u00a0Quand les résidus de jardin sont-ils ramassés?\u00a0», avec cinq sources officielles de markham.ca',
  },
}

/*
 * The home hero. An asymmetric two-column composition from `lg`: the promise on the left, set large
 * and left-aligned, and the "try it" card on the right, which lists real questions and ends in the
 * one filled button that opens the live assistant. On phones it stacks: promise, card, app.
 *
 * Its one authored motion is the headline's second line writing on from the left (`.hero-write-on`
 * in globals.css); under reduced motion it is simply there.
 */
export function HeroTryLive({ locale = 'en' }: { locale?: Locale }) {
  const t = copy[locale]
  // Chinese breaks between characters: keep punctuation off the start of a line
  const cjk = locale === 'zh' ? '[line-break:strict]' : ''
  return (
    <section
      id="try"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-10 pb-14 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24 bg-gradient-to-br from-primary-50 via-white to-primary-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950"
    >
      {/* Old links to /#demo land here too */}
      <span id="demo" className="absolute -top-16" aria-hidden="true" />
      {/* Radial gradient instead of a blur filter: same soft glow, far cheaper to paint. It sits behind the card. */}
      <div aria-hidden="true" className="pointer-events-none absolute right-[-10%] top-1/2 h-[720px] w-[720px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(98,125,152,0.16)_0%,transparent_65%)]" />
      {/* Dot grid: slate dots on light, white dots on dark; fades out towards the headline */}
      <div aria-hidden="true" className="absolute inset-0 text-slate-900 opacity-[0.07] dark:text-white dark:opacity-5 [mask-image:linear-gradient(to_left,black,transparent_75%)]">
        <div
          className="absolute inset-0"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)', backgroundSize: '40px 40px' }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-10 xl:gap-x-16">
        {/* The promise */}
        <div className="lg:col-span-7 lg:row-start-1 lg:self-end">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-sm font-medium text-primary-700 dark:border-primary-500/30 dark:bg-primary-600/20 dark:text-primary-200">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary-500 dark:bg-primary-300" />
            {t.badge}
          </p>

          <h1
            id="hero-title"
            // Tight Latin tracking and leading; Chinese glyphs need their full em and a little more air
            className={`text-[2.5rem] font-bold text-slate-900 sm:text-[3rem] lg:text-[3.75rem] xl:text-[4.25rem] dark:text-white ${locale === 'zh' ? 'leading-[1.2] [line-break:strict]' : 'leading-[1.08] tracking-[-0.02em]'}`}
          >
            <span className="block text-balance">{t.titleLead}</span>
            <span className="hero-write-on mt-1 block text-balance text-primary-600 dark:text-primary-300">{t.titleRest}</span>
          </h1>

          <p className={`mt-6 max-w-[60ch] text-lg leading-relaxed text-slate-600 text-pretty md:mt-8 md:text-xl dark:text-slate-300 ${cjk}`}>
            {t.intro}
          </p>

          {/* On phones the card's button would sit below the first screen, so it comes first here */}
          <div className="mt-7 flex items-center gap-2 lg:hidden">
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary-600 px-5 py-4 text-center text-base font-semibold leading-tight text-balance sm:px-8 sm:text-lg text-white shadow-lg shadow-primary-600/25 transition hover:-translate-y-0.5 hover:bg-primary-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300 motion-reduce:hover:translate-y-0 sm:flex-none dark:shadow-primary-900/40"
            >
              {t.tryLive}
              <ArrowUpRight className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              <NewTabHint />
            </a>
            <InfoTip label={t.infoLabel} text={t.tryLiveNote} />
          </div>
        </div>

        {/* The "try it" card: real questions, then the one way to ask them */}
        <div className="relative lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center">
          {/* The app itself, tilted behind the card, its question and answer showing above it (wide screens;
              phones meet the screenshots in the app section) */}
          <div className="pointer-events-none absolute -top-4 right-6 hidden w-60 rotate-[5deg] lg:block 2xl:right-0 2xl:w-72">
            <div className="rounded-[2.25rem] border-4 border-slate-700 bg-slate-900 p-2 shadow-2xl dark:border-slate-600">
              <Image
                src="/screenshots/app-answer.png"
                alt={t.answerAlt}
                width={1080}
                height={2424}
                sizes="288px"
                loading="eager"
                className="h-auto w-full rounded-[1.75rem]"
              />
            </div>
          </div>
          <div className="relative rounded-2xl border border-slate-200 bg-white lg:mt-52 lg:mr-20 lg:shadow-xl dark:border-slate-700 dark:bg-slate-900">
            <p id="hero-examples" className="px-5 pt-5 text-xs font-semibold uppercase tracking-wider text-primary-600 sm:px-6 sm:pt-6 dark:text-primary-300">
              {t.examplesLabel}
            </p>
            <ul aria-labelledby="hero-examples" className="mt-3 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {t.examples.map((example, i) => (
                <li key={example} className="flex items-baseline gap-4 px-5 py-3.5 sm:px-6">
                  <span aria-hidden="true" className="w-5 flex-shrink-0 text-sm tabular-nums text-slate-500 dark:text-slate-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`text-base text-slate-800 md:text-lg dark:text-slate-100 ${cjk}`}>{quote(example, locale)}</span>
                </li>
              ))}
            </ul>
            <div className="hidden lg:flex items-center gap-2 p-6">
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary-600 px-5 py-4 text-center text-base font-semibold leading-tight text-balance sm:px-8 sm:text-lg text-white shadow-lg shadow-primary-600/25 transition hover:-translate-y-0.5 hover:bg-primary-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300 motion-reduce:hover:translate-y-0 sm:flex-none dark:shadow-primary-900/40"
              >
                {t.tryLive}
                <ArrowUpRight className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                <NewTabHint />
              </a>
              <InfoTip label={t.infoLabel} text={t.tryLiveNote} />
            </div>
          </div>
        </div>

        {/* The app, set apart by a rule */}
        <div className="border-t border-slate-200 pt-6 lg:col-span-7 lg:row-start-2 dark:border-slate-700/80">
          <p className={`flex items-start gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 ${cjk}`}>
            <Smartphone className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
            {t.getApp}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <StoreButton href={GOOGLE_PLAY_URL} store="Google Play" lead={t.googlePlayLead} soon={t.comingSoon} />
            <StoreButton href={APP_STORE_URL} store={t.appStore} lead={t.appStoreLead} soon={t.comingSoon} />
          </div>
        </div>
      </div>
    </section>
  )
}

// Also used by the homepage's app section
export function StoreButton({ href, store, lead, soon = 'Coming soon to' }: { href: string; store: string; lead: string; soon?: string }) {
  const body = (
    <>
      <span className={`block text-xs ${href ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>{href ? lead : soon}</span>
      <span className={`block text-base font-semibold ${href ? 'text-white' : 'text-slate-700 dark:text-white'}`}>{store}</span>
    </>
  )
  const base = 'min-w-[11rem] px-5 py-2.5 rounded-xl border text-left leading-tight'
  if (!href) {
    return (
      <span aria-disabled="true" className={`${base} border-dashed border-slate-300 bg-white/70 dark:border-slate-600 dark:bg-slate-800/60 cursor-default`}>
        {body}
      </span>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} border-slate-900 dark:border-slate-500 bg-black hover:border-slate-500 dark:hover:border-slate-300 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300`}
    >
      {body}
      <NewTabHint />
    </a>
  )
}
