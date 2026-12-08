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
  return answerParams('en')
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return answerMetadata('en', (await params).slug)
}

export default async function AnswerEn({ params }: { params: Promise<{ slug: string }> }) {
  return <AnswerPage lang="en" slug={(await params).slug} />
}
