import type { Metadata } from 'next'

import { AboutPage } from '@/components/pages/AboutPage'
import { languageAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'About AydenAIT Solutions',
  description:
    'Hey Markham is made by AydenAIT Solutions, a software startup in Toronto that designs, builds and runs Hey Markham, the city life assistant for residents.',
  alternates: { canonical: '/about', languages: languageAlternates('/about') },
}

export default function AboutPageEn() {
  return <AboutPage locale="en" />
}
