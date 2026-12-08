import { WinterPage, winterMetadata } from '@/components/pages/WinterPage'

// Re-read the verified answers hourly (lib/answers.ts)
export const revalidate = 3600

export const metadata = winterMetadata('en')

export default function WinterEn() {
  return <WinterPage lang="en" />
}
