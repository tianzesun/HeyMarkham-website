import type { Metadata } from 'next'

import { AboutPage } from '@/components/pages/AboutPage'
import { languageAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: '关于 AydenAIT Solutions',
  description:
    'Hey Markham 由 AydenAIT Solutions 开发。这是一家位于多伦多的软件初创公司，负责设计、开发并运营 Hey Markham。',
  alternates: { canonical: '/zh/about', languages: languageAlternates('/zh/about') },
}

export default function AboutPageZh() {
  return <AboutPage locale="zh" />
}
