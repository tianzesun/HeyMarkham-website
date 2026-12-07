import type { Metadata } from 'next'
import { metadata as site } from './metadata'
import { RootDocument } from '@/components/RootDocument'
import { NotFound } from '@/components/NotFound'

// URLs that match no route. With a root layout per language there's no single layout for Next.js
// to wrap a 404 in, so this renders the whole document itself (experimental.globalNotFound).
export const metadata: Metadata = {
  // It has no layout to inherit from, so it takes the site's metadata (metadataBase, icons) directly
  ...site,
  title: 'Page not found | Hey Markham',
  robots: { index: false },
}

export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
      <NotFound locale="en" />
    </RootDocument>
  )
}
