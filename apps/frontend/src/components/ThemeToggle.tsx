'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { Sun, Moon } from 'lucide-react';
import type { Locale } from '../lib/i18n';

type Theme = 'light' | 'dark';

// The "dark" class on <html> is the source of truth (theme-init.js sets it before React loads),
// so the toggle reads it directly and re-renders whenever it changes.
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
};
const currentTheme = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
const serverTheme = (): Theme => 'light';

const ariaLabel: Record<Locale, (to: Theme) => string> = {
  en: (to) => `Switch to ${to} mode`,
  zh: (to) => (to === 'dark' ? '切换到深色模式' : '切换到浅色模式'),
  fr: (to) => (to === 'dark' ? 'Passer au mode sombre' : 'Passer au mode clair'),
};

// `large` matches the 48px button beside it in the phone menu; otherwise it's a 44px square
export const ThemeToggle = ({ locale, large = false }: { locale: Locale; large?: boolean }) => {
  const theme = useSyncExternalStore(subscribe, currentTheme, serverTheme);

  // Follow the system setting until the visitor picks a theme
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try { saved = localStorage.getItem('theme'); } catch {}
      if (!saved) document.documentElement.classList.toggle('dark', e.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = () => {
    const newTheme: Theme = theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', newTheme); } catch {}
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20 dark:hover:text-white transition-colors ${
        large ? 'h-12 w-12' : 'h-11 w-11'
      }`}
      aria-label={ariaLabel[locale](theme === 'light' ? 'dark' : 'light')}
    >
      {theme === 'light' ? (
        <Moon className="w-5 h-5" aria-hidden="true" />
      ) : (
        <Sun className="w-5 h-5" aria-hidden="true" />
      )}
    </button>
  );
};
