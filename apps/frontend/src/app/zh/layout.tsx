import { RootDocument } from '@/components/RootDocument'

export { metadata, viewport } from '../metadata'

// Root layout for the Chinese pages, under /zh. Each language has its own, so <html lang> is right in the server HTML.
export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="zh">{children}</RootDocument>
}
