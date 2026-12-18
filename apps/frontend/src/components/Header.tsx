'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { LIVE_URL } from '../lib/links';
import { LanguageSwitcher } from './LanguageSwitcher';
import { localeHome, localeOf, localisePath, type Locale } from '../lib/i18n';
import { NewTabHint } from './NewTabHint';

const copy: Record<Locale, {
  nav: { name: string; href: string }[];
  about: string;
  tryItLive: string;
  openMenu: string;
  closeMenu: string;
  navLabel: string;
}> = {
  en: {
    nav: [
      { name: 'What it does', href: '#features' },
      { name: 'The app', href: '#app' },
      { name: 'Why trust it', href: '#trust' },
      { name: 'For municipalities', href: '#contact' },
    ],
    about: 'About',
    tryItLive: 'Try it',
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
    about: '关于我们',
    tryItLive: '试一试',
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
    about: 'À propos',
    tryItLive: 'Essayer',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    navLabel: 'Navigation principale',
  },
};

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // The root layout renders the Header without knowing the route, so locale comes from the pathname
  const pathname = usePathname();
  const locale = localeOf(pathname);
  const t = copy[locale];
  const home = localeHome(locale);
  // Home page sections, then the About page (its own route, marked as current when you're on them)
  const page = (name: string, path: string) => {
    const href = localisePath(path, locale);
    return { name, href, current: pathname === href };
  };
  const navigation = [
    ...t.nav.map((item) => ({ name: item.name, href: `${home}${item.href}`, current: false })),
    page(t.about, '/about'),
  ];

  // Where the full menu replaces the ☰ button: lg, except French, whose longer labels need xl.
  // Full class names, so Tailwind sees them.
  const desktop = locale === 'fr'
    ? { show: 'hidden xl:flex', hide: 'xl:hidden', query: '(min-width: 1280px)' }
    : { show: 'hidden lg:flex', hide: 'lg:hidden', query: '(min-width: 1024px)' };

  // Shadow and border appear once the page scrolls under the header
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // While the phone menu is open: Escape closes it and hands focus back to the ☰ button, the page
  // behind it doesn't scroll, and widening the window to the desktop menu closes it
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const wide = window.matchMedia(desktop.query);
    const onWide = (e: MediaQueryListEvent) => { if (e.matches) setIsMenuOpen(false); };
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      root.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [isMenuOpen, desktop.query]);

  // Lifted (border and soft shadow) once the page scrolls under it, or while the phone menu covers the page
  const lifted = isScrolled || isMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] border-b transition-[box-shadow,border-color] duration-300 ${
        isMenuOpen ? 'bg-white dark:bg-slate-900' : 'bg-white/[0.97] dark:bg-slate-900/[0.97]'
      } ${
        lifted ? 'border-slate-200 dark:border-slate-700/80 shadow-[0_4px_20px_-5px_rgba(15,23,42,0.08)] dark:shadow-[0_4px_20px_-5px_rgba(0,0,0,0.25)]' : 'border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-3 h-16">
          {/* Logo */}
          <Link href={home} className="-mx-1 flex min-h-11 items-center gap-3 rounded-lg px-1">
            <Image src="/logo.png" alt="" width={36} height={36} priority className="w-9 h-9 rounded-lg" />
            <span className="text-lg font-bold text-slate-900 dark:text-white whitespace-nowrap">
              Hey Markham
            </span>
          </Link>

          {/* Desktop navigation: from lg up (xl for French, see `desktop`). The current page is underlined. */}
          <nav aria-label={t.navLabel} className={`${desktop.show} items-center gap-1 xl:gap-3`}>
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={item.current ? 'page' : undefined}
                className="inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-2 text-sm font-medium text-slate-700 decoration-2 underline-offset-[6px] transition-colors hover:text-primary-600 dark:text-white dark:hover:text-primary-200 aria-[current=page]:text-primary-700 aria-[current=page]:underline dark:aria-[current=page]:text-primary-200"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Theme, language and the one filled button */}
          <div className={`${desktop.show} items-center gap-2 xl:gap-3`}>
            <ThemeToggle locale={locale} />
            {/* Short language name ("EN") until xl, so the menu fits at 1024px */}
            <div className="xl:hidden"><LanguageSwitcher pathname={pathname} locale={locale} compact /></div>
            <div className="hidden xl:block"><LanguageSwitcher pathname={pathname} locale={locale} /></div>
            <a
              href={LIVE_URL}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 px-5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium text-sm whitespace-nowrap transition-all shadow-sm hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-300"
            >
              {t.tryItLive}
              <ArrowUpRight size={16} aria-hidden="true" />
              <NewTabHint />
            </a>
          </div>

          {/* Phones and tablets: language, then the menu button. The theme toggle moves into the menu,
              so the bar fits at 360px. */}
          <div className={`${desktop.hide} flex items-center gap-1`}>
            <LanguageSwitcher pathname={pathname} locale={locale} compact />
            <button
              ref={menuButton}
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={isMenuOpen}
              aria-controls="site-menu"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white transition-colors"
            >
              {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Phone menu: a solid sheet that fills the screen under the bar. Its height opens from 0 with an
            exponential ease-out; under reduced motion it only fades. */}
        <div
          id="site-menu"
          className={`${desktop.hide} grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-opacity motion-reduce:duration-200 ${
            isMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
          inert={!isMenuOpen}
        >
          <div className="overflow-hidden">
            <div className="flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto overscroll-contain border-t border-slate-200 dark:border-slate-800">
              <nav aria-label={t.navLabel} className="pt-2">
                <ol>
                  {navigation.map((item, index) => (
                    <li key={item.name} className="border-b border-slate-200 dark:border-slate-800">
                      <Link
                        href={item.href}
                        aria-current={item.current ? 'page' : undefined}
                        className="group flex min-h-14 items-baseline gap-4 py-3.5 text-xl font-semibold text-slate-900 transition-colors hover:text-primary-600 dark:text-white dark:hover:text-primary-200 aria-[current=page]:text-primary-700 dark:aria-[current=page]:text-primary-200"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <span aria-hidden="true" className="w-6 shrink-0 text-sm font-normal tabular-nums text-slate-500 dark:text-slate-400 group-aria-[current=page]:text-primary-600 dark:group-aria-[current=page]:text-primary-300">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="mt-auto flex items-center gap-3 py-6">
                <a
                  href={LIVE_URL}
                  target="_blank" rel="noopener noreferrer"
                  className="flex min-h-12 flex-1 items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-5 rounded-lg font-semibold text-base transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t.tryItLive}
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <NewTabHint />
                </a>
                <ThemeToggle locale={locale} large />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
