import type { Metadata } from 'next'

import { AnswerPage, answerMetadata, answerParams } from '@/components/pages/AnswerPages'

// Re-read the verified answers hourly (lib/answers.ts); answers added since the build render on
// first visit
export const revalidate = 3600

export function generateStaticParams() {
  return answerParams('en')
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return answerMetadata('en', (await params).slug)
}

export default async function AnswerEn({ params }: { params: Promise<{ slug: string }> }) {
  return <AnswerPage lang="en" slug={(await params).slug} />
}
