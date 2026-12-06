import type { Metadata } from 'next'

import { AnswerPage, answerMetadata, answerParams } from '@/components/pages/AnswerPages'

// Re-read the verified answers hourly (lib/answers.ts); answers added since the build render on
// first visit
export const revalidate = 3600

export function generateStaticParams() {
  return answerParams('zh')
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return answerMetadata('zh', (await params).slug)
}

export default async function AnswerZh({ params }: { params: Promise<{ slug: string }> }) {
  return <AnswerPage lang="zh" slug={(await params).slug} />
}
