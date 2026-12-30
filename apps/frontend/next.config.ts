import type { NextConfig } from 'next'
import withBundleAnalyzer from '@next/bundle-analyzer'

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})

const isDev = process.env.NODE_ENV !== 'production'

// Content Security Policy: only this site's own scripts, styles, fonts and connections.
// 'unsafe-inline' scripts are needed for the statically rendered pages' inline Next.js data
// (nonces would force every page to render per request). Dev adds what hot reload needs.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? ' ws: https://va.vercel-scripts.com' : ''}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['lucide-react'],
  serverExternalPackages: ['sharp'],
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  productionBrowserSourceMaps: false,
  experimental: {
    optimizePackageImports: ['lucide-react'],
    // Each language has its own root layout (app/(en), app/zh, app/fr), so unknown URLs need
    // app/global-not-found.tsx: there's no single root layout to wrap a 404 in.
    globalNotFound: true,
  },
  images: {
    // Only the site's own files (public/screenshots) are optimised. No remotePatterns: allowing any
    // host would let anyone use /_next/image to fetch and resize other sites' images on our quota.
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
  },
  // The old Vercel address sends every path (and its query string) to the real domain. Only this
  // exact host matches, so preview deployments on other *.vercel.app addresses still load.
  redirects: async () => [
    {
      source: '/:path*',
      has: [{ type: 'host', value: 'heymarkham.vercel.app' }],
      destination: 'https://heymarkham.aydenait.com/:path*',
      permanent: true,
    },
    // Hiring moved to the company site; old links to the careers page (any language) go there
    ...['/careers', '/zh/careers', '/fr/careers'].map(source => ({
      source,
      destination: 'https://aydenait.com/careers',
      permanent: true,
    })),
    // A short address for the account deletion page (e.g. for app store listings)
    {
      source: '/delete-account',
      destination: '/app/delete-account',
      permanent: true,
    },
  ],
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'Content-Security-Policy',
          value: contentSecurityPolicy,
        },
        {
          // Browsers remember to use HTTPS only, for two years
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains',
        },
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin',
        },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=()',
        },
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on',
        },
      ],
    },
    {
      // The till page scans residents' QR codes with this site's own camera access (a later
      // match replaces the header above)
      source: '/till',
      headers: [{ key: 'Permissions-Policy', value: 'camera=(self), microphone=(), geolocation=()' }],
    },
  ],
}

export default bundleAnalyzer(nextConfig)
