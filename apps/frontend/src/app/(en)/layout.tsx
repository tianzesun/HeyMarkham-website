import { RootDocument } from '@/components/RootDocument'

export { metadata, viewport } from '../metadata'

// Root layout for the English pages, at the site root (the group adds nothing to their URLs). Each language has its own, so <html lang> is right in the server HTML.
export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>
}
