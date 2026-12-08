'use client';

import { usePathname } from 'next/navigation';
import { localeOf, type Locale } from '../lib/i18n';

const label: Record<Locale, string> = {
  en: ' (opens in a new tab)',
  zh: '（在新标签页中打开）',
  fr: ' (s’ouvre dans un nouvel onglet)',
};

/**
 * Put inside every target="_blank" link: screen readers hear that the link opens a new tab
 * (WCAG G201); sighted visitors already get the ↗ icon or nearby text. The locale comes from
 * the pathname, like Header and Footer, so server and client components can both use it.
 */
export function NewTabHint() {
  return <span className="sr-only">{label[localeOf(usePathname())]}</span>;
}
