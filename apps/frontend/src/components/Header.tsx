'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { LIVE_URL } from '../lib/links';
import { LanguageSwitcher } from './LanguageSwitcher';
import { localeHome, localeOf, localisePath, type Locale } from '../lib/i18n';
import { NewTabHint } from './NewTabHint';

const copy: Record<Locale, {
  nav: { name: string; href: string }[];
  careers: string;
  about: string;
  tryItLive: string;
  openMenu: string;
  closeMenu: string;
  navLabel: string;
}> = {
  en: {
    nav: [
      { name: 'What It Does', href: '#features' },
      { name: 'The App', href: '#app' },
      { name: 'Why Trust It', href: '#trust' },
      { name: 'For Municipalities', href: '#contact' },
    ],
    careers: 'Careers',
    about: 'About',
    tryItLive: 'Try it live',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    navLabel: 'Main',
  },
  zh: {
    nav: [
      { name: '功能介绍', href: '#features' },
      { name: '手机应用', href: '#app' },
      { name: '为何可信', href: '#trust' },
      { name: '面向市政机构', href: '#contact' },
    ],
    careers: '加入我们',
    about: '关于我们',
    tryItLive: '在线体验',
    openMenu: '打开菜单',
    closeMenu: '关闭菜单',
    navLabel: '主导航',
  },
  fr: {
    nav: [
      { name: 'Ce qu’il fait', href: '#features' },
      { name: 'L’application', href: '#app' },
      { name: 'Pourquoi s’y fier', href: '#trust' },
      { name: 'Pour les municipalités', href: '#contact' },
    ],
    careers: 'Carrières',
    about: 'À propos',
    tryItLive: 'Essayer en ligne',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    navLabel: 'Navigation principale',
  },
};

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // The root layout renders the Header without knowing the route, so locale comes from the pathname
  const pathname = usePathname();
  const locale = localeOf(pathname);
  const t = copy[locale];
  const home = localeHome(locale);
  // Home page sections, then the Careers and About pages (their own routes, marked as current when you're on them)
  const page = (name: string, path: string) => {
    const href = localisePath(path, locale);
    return { name, href, current: pathname === href };
  };
  const navigation = [
    ...t.nav.map((item) => ({ name: item.name, href: `${home}${item.href}`, current: false })),
    page(t.careers, '/careers'),
    page(t.about, '/about'),
  ];

  // Where the full menu replaces the ☰ button: lg, except French, whose longer labels need xl.
  // Full class names, so Tailwind sees them.
  const desktop = locale === 'fr'
    ? { show: 'hidden xl:flex', hide: 'xl:hidden' }
    : { show: 'hidden lg:flex', hide: 'lg:hidden' };

  // Shadow and border appear once the page scrolls under the header
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Escape closes the phone menu
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] border-b bg-white/[0.97] dark:bg-slate-900/[0.97] transition-[box-shadow,border-color] duration-300 ${
        isScrolled ? 'border-slate-200 dark:border-slate-700/80 shadow-[0_4px_20px_-5px_rgba(15,23,42,0.08)] dark:shadow-[0_4px_20px_-5px_rgba(0,0,0,0.25)]' : 'border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-3 h-16">
          {/* Logo */}
          <Link href={home} className="animate-fade-up flex items-center gap-3 rounded-lg">
            <Image src="/logo.png" alt="" width={36} height={36} priority className="w-9 h-9 rounded-lg" />
            <span className="text-lg font-bold text-slate-900 dark:text-white whitespace-nowrap">
              Hey Markham
            </span>
          </Link>

          {/* Desktop navigation: from lg up (xl for French, see `desktop`) */}
          <nav aria-label={t.navLabel} className={`${desktop.show} items-center gap-3 xl:gap-6`}>
            {navigation.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={item.current ? 'page' : undefined}
                className="animate-fade-up whitespace-nowrap text-sm font-medium text-slate-700 hover:text-primary-600 dark:text-white dark:hover:text-primary-200 transition-colors"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className={`animate-fade-up ${desktop.show} items-center gap-2 xl:gap-3 [animation-delay:300ms]`}>
            <ThemeToggle locale={locale} />
            {/* Short language name ("EN") until xl, so the menu fits at 1024px */}
            <div className="xl:hidden"><LanguageSwitcher pathname={pathname} locale={locale} compact /></div>
            <div className="hidden xl:block"><LanguageSwitcher pathname={pathname} locale={locale} /></div>
            <a
              href={LIVE_URL}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium text-sm whitespace-nowrap transition-all shadow-sm hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
            >
              {t.tryItLive}
              <ArrowUpRight size={16} aria-hidden="true" />
              <NewTabHint />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className={`${desktop.hide} flex items-center gap-2`}>
            <ThemeToggle locale={locale} />
            <LanguageSwitcher pathname={pathname} locale={locale} compact />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={isMenuOpen}
              className="p-2 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation: grid row height animates from 0 to content height */}
        <div
          className={`${desktop.hide} grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-opacity ${
            isMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
          inert={!isMenuOpen}
        >
          <div className="overflow-hidden">
            <nav aria-label={t.navLabel} className="py-4 space-y-1 border-t border-slate-200 dark:border-slate-800">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={item.current ? 'page' : undefined}
                  className="block px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-800">
                <a
                  href={LIVE_URL}
                  target="_blank" rel="noopener noreferrer"
                  className="mx-4 flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t.tryItLive}
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <NewTabHint />
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};
