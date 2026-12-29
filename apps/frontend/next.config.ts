import type { NextConfig } from 'next'
import withBundleAnalyzer from '@next/bundle-analyzer'

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})

const isDev = process.env.NODE_ENV !== 'production'

// The demo app lives on its own server. Requests to this host are proxied there unchanged (the
// address bar keeps app.heymarkham.aydenait.com); none of this site's pages, redirects or headers
// apply to it.
const DEMO_HOST = 'app.heymarkham.aydenait.com'
const DEMO_ORIGIN = 'https://neurosmx10.utsc.utoronto.ca'
const demoHost = [{ type: 'host' as const, value: DEMO_HOST }]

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
    // The demo app lives under /heymarkham on its server; the bare demo address goes there
    { source: '/', has: demoHost, destination: '/heymarkham', permanent: false },
    {
      source: '/:path*',
      has: [{ type: 'host', value: 'heymarkham.vercel.app' }],
      destination: 'https://heymarkham.aydenait.com/:path*',
      permanent: true,
    },
    // Hiring moved to the company site; old links to the careers page (any language) go there
    ...['/careers', '/zh/careers', '/fr/careers'].map(source => ({
      source,
      missing: demoHost,
      destination: 'https://aydenait.com/careers',
      permanent: true,
    })),
  ],
  // beforeFiles runs before this site's pages and public files, so every path on the demo host
  // (including /, /_next/* and /api/*) goes to the demo server.
  rewrites: async () => ({
    beforeFiles: [
      {
        source: '/:path*',
        has: demoHost,
        destination: `${DEMO_ORIGIN}/:path*`,
      },
    ],
    afterFiles: [],
    fallback: [],
  }),
  // The demo server sets its own headers; this site's CSP would block its scripts
  headers: async () => [
    {
      source: '/(.*)',
      missing: demoHost,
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
      missing: demoHost,
      headers: [{ key: 'Permissions-Policy', value: 'camera=(self), microphone=(), geolocation=()' }],
    },
  ],
}

export default bundleAnalyzer(nextConfig)
