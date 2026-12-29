'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { LIVE_URL } from '../lib/links';
import { localeOf, localisePath, type Locale } from '../lib/i18n';
import { ArrowUpRight } from 'lucide-react';
import { NewTabHint } from './NewTabHint';
import { CompanyWordmark } from './CompanyWordmark';

// Footer links: slate-500 on white (4.8:1), slate-400 on slate-950 (7.9:1). Each is a 44px row on phones
// and tablets, so it's an easy tap target, and 36px from lg; the list pulls up by the row's spare height so
// the first link lines up under the heading.
const link = 'inline-flex min-h-11 lg:min-h-9 items-center text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-300 underline-offset-4 hover:underline transition-colors';
const list = '-mt-2.5 lg:-mt-1.5';
// Column headings are h2s (the footer starts a new section of the page), set as eyebrows
const heading = 'mb-3 text-xs font-medium text-slate-500 dark:text-slate-400';
// A link leaving the site: its label, with a ↗ that stays on the last word when the label wraps
const External = ({ children }: { children: React.ReactNode }) => (
  <span>
    {children}
    <ArrowUpRight size={14} aria-hidden="true" className="ml-1 inline-block align-[-0.125em] opacity-70" />
    <NewTabHint />
  </span>
);

const copy: Record<Locale, {
  tagline: string;
  productOf: string;
  explore: string;
  features: string;
  tryItLive: string;
  getApp: string;
  whatsNew: string;
  answers: string;
  about: string;
  resources: string;
  citySite: string;
  privacy: string;
  appHelp: string;
  contact: string;
  rights: string;
  disclaimer: string;
}> = {
  en: {
    tagline: 'Quick answers about City of Markham services, by voice or text.',
    productOf: 'A product of',
    explore: 'Explore',
    features: 'Features',
    tryItLive: 'Try it',
    getApp: 'Get the app',
    whatsNew: 'What’s new in the app',
    answers: 'Common questions',
    about: 'About AydenAIT Solutions',
    resources: 'Resources',
    citySite: 'City of Markham (official site)',
    privacy: 'Privacy Policy',
    appHelp: 'Mobile app help & privacy',
    contact: 'Contact',
    rights: 'All rights reserved.',
    disclaimer: 'Hey Markham is an independent product of AydenAIT Solutions Inc. and is not affiliated with or endorsed by the City of Markham.',
  },
  zh: {
    tagline: '用语音或文字，快速获取万锦市服务信息。',
    productOf: '出品方',
    explore: '快速链接',
    features: '功能介绍',
    tryItLive: '试一试',
    getApp: '下载应用',
    whatsNew: '应用更新日志',
    answers: '常见问题',
    about: '关于 AydenAIT Solutions',
    resources: '相关资源',
    citySite: '万锦市官网',
    privacy: '隐私政策',
    appHelp: '应用帮助与隐私',
    contact: '联系我们',
    rights: '版权所有。',
    disclaimer: 'Hey Markham 是 AydenAIT Solutions Inc. 的独立产品，与万锦市没有隶属关系，也未获得万锦市的背书。',
  },
  fr: {
    tagline: 'Des réponses rapides sur les services de la Ville de Markham, à voix haute ou par écrit.',
    productOf: 'Un produit de',
    explore: 'Explorer',
    features: 'Fonctionnalités',
    tryItLive: 'Essayer',
    getApp: 'Télécharger l’application',
    whatsNew: 'Nouveautés de l’application (en anglais)',
    answers: 'Questions fréquentes (en anglais)',
    about: 'À propos d’AydenAIT Solutions',
    resources: 'Ressources',
    citySite: 'Ville de Markham (site officiel)',
    privacy: 'Politique de confidentialité (en anglais)',
    appHelp: 'Aide et confidentialité de l’application mobile',
    contact: 'Nous joindre',
    rights: 'Tous droits réservés.',
    disclaimer: 'Hey Markham est un produit indépendant d’AydenAIT Solutions Inc., qui n’est ni affilié à la Ville de Markham ni approuvé par celle-ci.',
  },
};

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const locale = localeOf(usePathname());
  const t = copy[locale];

  // Internal links follow the locale; external ones never change
  const internal = (path: string) => localisePath(path, locale);

  return (
    // The AydenAIT night stage closes every page, as on aydenait.com (the `dark` class pins the night colours inside)
    <footer className="dark border-t border-slate-800 bg-slate-950 px-4 sm:px-6 lg:px-8 pt-14 pb-10 md:pt-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          {/* Who we are: the wordmark, then the tagline at lead size as the footer's one large line (break-keep: Chinese breaks only at its punctuation) */}
          <div className="col-span-2 lg:col-span-4 lg:pr-8">
            <Link href={internal('/')} className="-mx-1 inline-flex min-h-11 items-center gap-2.5 rounded-lg px-1">
              <Image src="/logo.png" alt="" width={32} height={32} className="w-8 h-8 rounded-lg" />
              <span className="font-bold text-slate-900 dark:text-white">Hey Markham</span>
            </Link>
            <p className="mt-4 max-w-[30ch] text-lg leading-snug text-slate-700 text-balance break-keep dark:text-slate-300 sm:text-xl">
              {t.tagline}
            </p>
            {/* The company behind the product, in the company's own lock-up */}
            <a href="https://www.aydenait.com" target="_blank" rel="noopener noreferrer" className="group mt-6 -mx-1 inline-flex flex-col gap-2 rounded-lg px-1 py-1">
              <span className="text-xs text-slate-400">{t.productOf}</span>
              <CompanyWordmark className="text-xl" />
              <NewTabHint />
            </a>
          </div>

          {/* Explore: the app, then the company */}
          <nav aria-labelledby="footer-explore" className="lg:col-span-3">
            <h2 id="footer-explore" className={heading}>{t.explore}</h2>
            <ul className={list}>
              <li><Link href={internal('/#features')} className={link}>{t.features}</Link></li>
              <li><a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className={link}><External>{t.tryItLive}</External></a></li>
              <li><Link href={internal('/#app')} className={link}>{t.getApp}</Link></li>
              <li><Link href={internal('/answers')} className={link}>{t.answers}</Link></li>
              <li><Link href={internal('/app/releases')} className={link}>{t.whatsNew}</Link></li>
              <li><Link href={internal('/about')} className={link}>{t.about}</Link></li>
            </ul>
          </nav>

          {/* Resources */}
          <nav aria-labelledby="footer-resources" className="lg:col-span-3">
            <h2 id="footer-resources" className={heading}>{t.resources}</h2>
            <ul className={list}>
              <li><a href="https://www.markham.ca" target="_blank" rel="noopener noreferrer" className={link}><External>{t.citySite}</External></a></li>
              <li><Link href={internal('/privacy')} className={link}>{t.privacy}</Link></li>
              <li><Link href={internal('/app/support')} className={link}>{t.appHelp}</Link></li>
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2">
            <h2 className={heading}>{t.contact}</h2>
            <ul className={list}>
              <li><a href="mailto:contact@aydenait.com" className={`${link} break-all`}>contact@aydenait.com</a></li>
              <li><a href="tel:+12898599523" className={`${link} tabular-nums`}>289-859-9523</a></li>
            </ul>
          </div>
        </div>

        {/* The foot: copyright, then the independence notice, once */}
        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400 md:flex-row md:items-baseline md:justify-between md:gap-12">
          <p className="shrink-0 tabular-nums">
            © {currentYear} <a href="https://www.aydenait.com" target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-300 underline underline-offset-4 hover:no-underline">AydenAIT Solutions Inc.<NewTabHint /></a> {t.rights}
          </p>
          <p className="max-w-[75ch] md:text-right">
            {t.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
};
