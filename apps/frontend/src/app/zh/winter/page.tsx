import { WinterPage, winterMetadata } from '@/components/pages/WinterPage'

// Re-read the verified answers hourly (lib/answers.ts)
export const revalidate = 3600

export const metadata = winterMetadata('zh')

export default function WinterZh() {
  return <WinterPage lang="zh" />
}
