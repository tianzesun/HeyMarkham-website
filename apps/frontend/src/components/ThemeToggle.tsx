'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { Sun, Moon } from 'lucide-react';
import type { Locale } from '../lib/i18n';
import { savedTheme, saveTheme, type Theme } from '../lib/theme';

// Light/dark toggle: one pill holding a sun and a moon, with a thumb under the theme in use, the same control as
// aydenait.com's. One press flips it. The "dark" class on <html> is the source of truth (theme-init.js sets it before
// React loads), and the thumb and lit icon are styled from it (dark: variants), so the page is right before hydration.
// The choice is saved in a cookie shared with aydenait.com (src/lib/theme.ts).
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
};
const currentTheme = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
const serverTheme = (): Theme | null => null;

const label: Record<Locale, string> = {
  en: 'Dark mode',
  zh: '深色模式',
  fr: 'Mode sombre',
};

// `large` matches the 48px button beside it in the phone menu; otherwise it's 44px tall
export const ThemeToggle = ({ locale, large = false }: { locale: Locale; large?: boolean }) => {
  const theme = useSyncExternalStore<Theme | null>(subscribe, currentTheme, serverTheme);

  // Follow the system setting until the visitor picks a theme
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (!savedTheme()) document.documentElement.classList.toggle('dark', e.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = () => {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
    saveTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
  };

  // It sits only in the header, which pins the night colours (the `dark` class), so it's drawn in those; the thumb
  // and the lit icon follow <html class="dark">, the theme actually in use
  const size = large ? 'h-10 w-10' : 'h-9 w-9';
  const cell = `relative inline-flex ${size} items-center justify-center rounded-full transition-colors`;
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label[locale]}
      aria-pressed={theme === null ? undefined : theme === 'dark'}
      className="group relative inline-flex shrink-0 items-center rounded-full border border-white/10 bg-white/5 p-1 transition-colors hover:border-white/20"
    >
      <span
        aria-hidden="true"
        className={`absolute left-1 top-1 ${size} rounded-full bg-white/15 transition-transform duration-300 ease-out motion-reduce:transition-none ${
          large ? '[html.dark_&]:translate-x-10' : '[html.dark_&]:translate-x-9'
        }`}
      />
      <span aria-hidden="true" className={`${cell} text-white [html.dark_&]:text-slate-400 [html.dark_&]:group-hover:text-white`}>
        <Sun className="w-4 h-4" />
      </span>
      <span aria-hidden="true" className={`${cell} text-slate-400 group-hover:text-white [html.dark_&]:text-white`}>
        <Moon className="w-4 h-4" />
      </span>
    </button>
  );
};
