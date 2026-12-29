import type { Metadata } from 'next'

import { AboutPage } from '@/components/pages/AboutPage'
import { languageAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'À propos d’AydenAIT Solutions',
  description:
    'Hey Markham est conçu par AydenAIT Solutions, une jeune entreprise de logiciels de Toronto qui conçoit, bâtit et exploite Hey Markham.',
  alternates: { canonical: '/fr/about', languages: languageAlternates('/fr/about') },
}

export default function AboutPageFr() {
  return <AboutPage locale="fr" />
}
