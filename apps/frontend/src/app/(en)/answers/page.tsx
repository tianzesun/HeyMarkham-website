import { AnswersIndexPage, answersIndexMetadata } from '@/components/pages/AnswerPages'

// Re-read the verified answers hourly (lib/answers.ts)
export const revalidate = 3600

export const metadata = answersIndexMetadata('en')

export default function AnswersIndexEn() {
  return <AnswersIndexPage lang="en" />
}
