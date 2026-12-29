import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PlayOnView } from '../PlayOnView';
import { localisePath, type Locale } from '../../lib/i18n';
import { NewTabHint } from '../NewTabHint';
import { Phrases } from '../Phrases';

// /about, /zh/about and /fr/about: the company behind Hey Markham. AydenAIT Solutions is a software product
// company with one product, Hey Markham; never describe it as a consultancy, agency or services firm.
// This site is about the product, for residents. Everything about the company (how municipalities subscribe,
// pilot requests, careers) is on the company site, aydenait.com: link to it once, don't repeat it here.
// No client names, awards, prices or figures that aren't approved.

const COMPANY_SITE = 'https://www.aydenait.com';

const en = {
  eyebrow: 'About us',
  title: 'AydenAIT Solutions',
  lead:
    'Hey Markham is made by AydenAIT Solutions, a software startup in Toronto. Hey Markham is our product: we design, build and run it.',

  proofTitle: 'Hey Markham, in practice',
  proof: [
    'Answers from official markham.ca pages, with every source listed',
    'Says so when it doesn’t know, instead of guessing',
    'Tells residents who to contact when something isn’t run by the City',
    'Finds your pickup day from your address and reminds you the night before',
  ],
  proofLink: 'See what Hey Markham does',

  companyTitle: 'The company behind Hey Markham',
  companyText: 'For municipalities, careers and everything else about the company, visit our company website.',
  companyLink: 'Visit aydenait.com',
};

type AboutCopy = typeof en;

const zh: AboutCopy = {
  eyebrow: '关于我们',
  title: 'AydenAIT Solutions',
  lead: 'Hey Markham 由 AydenAIT Solutions 开发。我们是一家位于多伦多的软件初创公司，Hey Markham 是我们的产品，由我们设计、开发并运营。',

  proofTitle: 'Hey Markham 的实际应用',
  proof: [
    '答案来自万锦市官方网页 markham.ca，并列出所有来源',
    '不知道时如实说明，而不是乱猜',
    '不归市政府管的事，会告诉居民该联系谁',
    '根据地址查出您的垃圾收集日，并在前一晚提醒您',
  ],
  proofLink: '了解 Hey Markham 的功能',

  companyTitle: 'Hey Markham 背后的公司',
  companyText: '市政合作、招聘以及公司的其他信息，请访问我们的公司官网。',
  companyLink: '访问 aydenait.com（英文）',
};

const fr: AboutCopy = {
  eyebrow: 'À propos',
  title: 'AydenAIT Solutions',
  lead:
    'Hey Markham est conçu par AydenAIT Solutions, une jeune entreprise de logiciels établie à Toronto. Hey Markham est notre produit : nous le concevons, le bâtissons et l’exploitons.',

  proofTitle: 'Hey Markham, concrètement',
  proof: [
    'Des réponses tirées des pages officielles de markham.ca, avec toutes leurs sources',
    'Le dit quand il ne sait pas, au lieu de deviner',
    'Indique aux résidents qui joindre quand un service ne relève pas de la Ville',
    'Trouve votre jour de collecte selon votre adresse et vous le rappelle la veille',
  ],
  proofLink: 'Découvrir ce que fait Hey Markham',

  companyTitle: 'L’entreprise derrière Hey Markham',
  companyText: 'Pour les municipalités, les carrières et tout ce qui concerne l’entreprise, visitez notre site d’entreprise.',
  companyLink: 'Visiter aydenait.com (en anglais)',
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
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-4">{t.eyebrow}</p>
            <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight leading-[1.15] text-slate-900 dark:text-white">
              <Phrases text={t.title} lang={locale} />
            </h1>
          </div>
          <div className="lg:col-span-7 lg:border-l lg:border-slate-200 lg:dark:border-slate-800 lg:pl-12">
            <p className="text-lg md:text-xl leading-relaxed text-slate-600 dark:text-slate-300 max-w-[60ch]">{t.lead}</p>
          </div>
        </div>
      </section>

      {/* Hey Markham as the working example */}
      <section className="py-14 md:py-20 px-6 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-x-12 gap-y-6">
          <div className="lg:col-span-4">
            <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight leading-snug text-slate-900 dark:text-white">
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

      {/* The company: one link to aydenait.com, where municipalities, careers and company information live */}
      <section className="py-16 md:py-24 px-6 bg-slate-100 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-x-12 gap-y-6 lg:items-end">
          <h2 className="lg:col-span-6 text-3xl sm:text-4xl md:text-5xl font-display font-semibold tracking-tight leading-tight text-slate-900 dark:text-white">
            <Phrases text={t.companyTitle} lang={locale} />
          </h2>
          <div className="lg:col-span-6 lg:pb-1">
            <p className="text-lg text-slate-700 dark:text-slate-300 max-w-[52ch]">{t.companyText}</p>
            <a
              href={COMPANY_SITE}
              target="_blank" rel="noopener noreferrer"
              className="bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 mt-6 inline-flex min-h-11 items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300"
            >
              {t.companyLink}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              <NewTabHint />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
