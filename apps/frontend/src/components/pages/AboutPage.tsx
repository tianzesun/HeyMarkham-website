import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PlayOnView } from '../PlayOnView';
import { localisePath, type Locale } from '../../lib/i18n';
import { NewTabHint } from '../NewTabHint';
import { Phrases } from '../Phrases';

// /about, /zh/about and /fr/about: the company behind Hey Markham. AydenAIT Solutions is a software product
// company with one product, Hey Markham; never describe it as a consultancy, agency or services firm.
// How municipalities subscribe (the business model), pilot requests and careers are on the company site.
// No client names, awards, prices or figures that aren't approved.

const COMPANY_SITE = 'https://www.aydenait.com';
const MUNICIPALITIES_URL = 'https://aydenait.com/municipalities';
const PILOT_URL = 'https://aydenait.com/municipalities#pilot';
const CAREERS_URL = 'https://aydenait.com/careers';
const EMAIL = 'contact@aydenait.com';

const en = {
  eyebrow: 'About us',
  title: 'AydenAIT Solutions',
  lead:
    'Hey Markham is made by AydenAIT Solutions, a software startup in Toronto. Hey Markham is our product: we design, build and run it.',
  leadLink: 'Visit our company website',

  proofTitle: 'Hey Markham, in practice',
  proof: [
    'Answers from official markham.ca pages, with every source listed',
    'Says so when it doesn’t know, instead of guessing',
    'Tells residents who to contact when something isn’t run by the City',
    'Finds your pickup day from your address and reminds you the night before',
  ],
  proofLink: 'See what Hey Markham does',

  cityTitle: 'For municipalities',
  cityText:
    'Residents use Hey Markham free. Municipalities subscribe to bring it to their own residents, usually after a pilot on their own official information.',
  cityModel: 'How pilots and subscriptions work',
  cityPilot: 'Request a pilot',

  ctaTitle: 'Work with us',
  ctaText: 'We’re hiring for Hey Markham. See the open roles on our company site, or email us.',
  ctaCareers: 'See open roles',
  ctaEmail: 'Or email',
};

type AboutCopy = typeof en;

const zh: AboutCopy = {
  eyebrow: '关于我们',
  title: 'AydenAIT Solutions',
  lead: 'Hey Markham 由 AydenAIT Solutions 开发。我们是一家位于多伦多的软件初创公司，Hey Markham 是我们的产品，由我们设计、开发并运营。',
  leadLink: '访问公司官网',

  proofTitle: 'Hey Markham 的实际应用',
  proof: [
    '答案来自万锦市官方网页 markham.ca，并列出所有来源',
    '不知道时如实说明，而不是乱猜',
    '不归市政府管的事，会告诉居民该联系谁',
    '根据地址查出您的垃圾收集日，并在前一晚提醒您',
  ],
  proofLink: '了解 Hey Markham 的功能',

  cityTitle: '面向市政府',
  cityText: '居民免费使用 Hey Markham。市政府通过订阅为本市居民提供这项服务，通常先用本市的官方信息进行试点。',
  cityModel: '了解试点与订阅方式（英文）',
  cityPilot: '申请试点（英文）',

  ctaTitle: '加入我们',
  ctaText: '我们正在为 Hey Markham 招聘。请在公司官网查看职位，或发邮件联系我们。',
  ctaCareers: '查看职位（英文）',
  ctaEmail: '或发邮件至',
};

const fr: AboutCopy = {
  eyebrow: 'À propos',
  title: 'AydenAIT Solutions',
  lead:
    'Hey Markham est conçu par AydenAIT Solutions, une jeune entreprise de logiciels établie à Toronto. Hey Markham est notre produit : nous le concevons, le bâtissons et l’exploitons.',
  leadLink: 'Visiter le site de l’entreprise (en anglais)',

  proofTitle: 'Hey Markham, concrètement',
  proof: [
    'Des réponses tirées des pages officielles de markham.ca, avec toutes leurs sources',
    'Le dit quand il ne sait pas, au lieu de deviner',
    'Indique aux résidents qui joindre quand un service ne relève pas de la Ville',
    'Trouve votre jour de collecte selon votre adresse et vous le rappelle la veille',
  ],
  proofLink: 'Découvrir ce que fait Hey Markham',

  cityTitle: 'Pour les municipalités',
  cityText:
    'Les résidents utilisent Hey Markham gratuitement. Les municipalités s’y abonnent pour l’offrir à leurs résidents, habituellement après un projet pilote fondé sur leur propre information officielle.',
  cityModel: 'Projets pilotes et abonnements (en anglais)',
  cityPilot: 'Demander un projet pilote (en anglais)',

  ctaTitle: 'Travailler avec nous',
  ctaText: 'Nous recrutons pour Hey Markham. Consultez les postes ouverts sur le site de l’entreprise, ou écrivez-nous.',
  ctaCareers: 'Voir les postes (en anglais)',
  ctaEmail: 'Ou écrivez à',
};

const copy: Record<Locale, AboutCopy> = { en, zh, fr };

// 44px link rows for the page's text links
const textLink =
  'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary-700 dark:text-primary-200 underline-offset-4 hover:underline';

export function AboutPage({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <div className="min-h-screen w-full bg-white dark:bg-slate-950">
      <PlayOnView />

      {/* Who we are: the name set large on the left, what the company does beside it */}
      <section className="px-6 pt-14 pb-14 md:pt-20 md:pb-20 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-x-12 gap-y-6 lg:items-end">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-300 mb-4">{t.eyebrow}</p>
            <h1 className="text-4xl md:text-5xl font-serif font-bold leading-[1.15] text-slate-900 dark:text-white">
              <Phrases text={t.title} lang={locale} />
            </h1>
          </div>
          <div className="lg:col-span-7 lg:border-l lg:border-slate-200 lg:dark:border-slate-800 lg:pl-12">
            <p className="text-lg md:text-xl leading-relaxed text-slate-600 dark:text-slate-300 max-w-[60ch]">{t.lead}</p>
            <a href={COMPANY_SITE} target="_blank" rel="noopener noreferrer" className={`mt-3 ${textLink}`}>
              {t.leadLink}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              <NewTabHint />
            </a>
          </div>
        </div>
      </section>

      {/* Hey Markham as the working example */}
      <section className="py-14 md:py-20 px-6 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-x-12 gap-y-6">
          <div className="lg:col-span-4">
            <h2 className="text-2xl md:text-3xl font-serif font-bold leading-snug text-slate-900 dark:text-white">
              <Phrases text={t.proofTitle} lang={locale} />
            </h2>
            <Link href={localisePath('/#features', locale)} className={`mt-3 ${textLink}`}>
              {t.proofLink}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-x-8 border-t border-slate-300 dark:border-slate-700">
            {t.proof.map(item => (
              <li key={item} className="flex gap-3 py-4 border-b border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 leading-relaxed">
                <Check className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary-600 dark:text-primary-300" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* For municipalities: the business model in a sentence, with the details on the company site */}
      <section className="py-14 md:py-20 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-x-12 gap-y-6">
          <h2 className="lg:col-span-4 text-2xl md:text-3xl font-serif font-bold leading-snug text-slate-900 dark:text-white">
            <Phrases text={t.cityTitle} lang={locale} />
          </h2>
          <div className="lg:col-span-8">
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-[60ch]">{t.cityText}</p>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-1">
              <a href={MUNICIPALITIES_URL} target="_blank" rel="noopener noreferrer" className={textLink}>
                {t.cityModel}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                <NewTabHint />
              </a>
              <a href={PILOT_URL} target="_blank" rel="noopener noreferrer" className={textLink}>
                {t.cityPilot}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                <NewTabHint />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Get in touch: one large left-set headline, with the actions beside it */}
      <section className="py-16 md:py-24 px-6 bg-primary-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-x-12 gap-y-6 lg:items-end">
          <h2 className="lg:col-span-6 text-3xl sm:text-4xl md:text-5xl font-serif font-bold leading-tight text-slate-900 dark:text-white">
            <Phrases text={t.ctaTitle} lang={locale} />
          </h2>
          <div className="lg:col-span-6 lg:pb-1">
            <p className="text-lg text-slate-700 dark:text-slate-300 max-w-[52ch]">{t.ctaText}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={CAREERS_URL}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 px-6 py-3 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300"
              >
                {t.ctaCareers}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                <NewTabHint />
              </a>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t.ctaEmail}{' '}
                <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center font-semibold text-primary-700 dark:text-primary-200 underline underline-offset-4 hover:text-slate-900 dark:hover:text-white">{EMAIL}</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
