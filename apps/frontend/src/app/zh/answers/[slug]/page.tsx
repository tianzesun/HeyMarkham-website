import type { Metadata } from 'next'

import { AnswerPage, answerMetadata, answerParams } from '@/components/pages/AnswerPages'

// Re-read the verified answers hourly (lib/answers.ts), so a prerendered answer stays current
export const revalidate = 3600

// Only answers that existed at build time have pages; anything else gets the prerendered 404.
// notFound() during an on-request render sends an empty HTML shell (the 404 appears only once
// JavaScript runs), so unknown slugs must not reach the page. Answers published since the last
// deploy appear on the next deploy.
export const dynamicParams = false

export function generateStaticParams() {
  return answerParams('zh')
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return answerMetadata('zh', (await params).slug)
}

export default async function AnswerZh({ params }: { params: Promise<{ slug: string }> }) {
  return <AnswerPage lang="zh" slug={(await params).slug} />
}
