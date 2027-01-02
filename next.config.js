import { withPayload } from '@payloadcms/next/withPayload'

import redirects from './redirects.js'

const NEXT_PUBLIC_SERVER_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined || process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      ...[NEXT_PUBLIC_SERVER_URL /* 'https://example.com' */].map((item) => {
        const url = new URL(item)

        return {
          hostname: url.hostname,
          protocol: url.protocol.replace(':', ''),
        }
      }),
      {
        protocol: 'https',
        hostname: 'www.superchennai.com',
      },
      {
        protocol: 'https',
        hostname: 'demo.superchennai.com',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
      },
      // Instagram video thumbnail and video CDN domains
      {
        protocol: 'https',
        hostname: 'scontent.cdninstagram.com',
      },
      {
        protocol: 'https',
        hostname: 'instagram.fmaa3-3.fna.fbcdn.net',
      },
      // Add more regions as needed, for example:
      {
        protocol: 'https',
        hostname: 'instagram.fdel1-1.fna.fbcdn.net',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/events-in-chennai/:slug',
        destination: '/chennai-events/:slug',
      },
      {
        source: '/live-sitemap.xml',
        destination: '/api/sitemaps/live',
      },
      {
        source: '/visit-sitemap.xml',
        destination: '/api/sitemaps/visit',
      },
      {
        source: '/work-sitemap.xml',
        destination: '/api/sitemaps/work',
      },
      {
        source: '/invest-sitemap.xml',
        destination: '/api/sitemaps/invest',
      },
      {
        source: '/innovate-sitemap.xml',
        destination: '/api/sitemaps/innovate',
      },
      {
        source: '/voice-of-chennai-sitemap.xml',
        destination: '/api/sitemaps/voice-of-chennai',
      },
      {
        source: '/neighbourhood-sitemap.xml',
        destination: '/api/sitemaps/neighbourhood',
      },
      {
        source: '/properties-sitemap.xml',
        destination: '/api/sitemaps/properties',
      },
      {
        source: '/golu-contest-sitemap.xml',
        destination: '/api/sitemaps/golu-contest',
      },
      {
        source: '/blog-sitemap.xml',
        destination: '/api/sitemaps/blog',
      },
      {
        source: '/cricket-score-sitemap.xml',
        destination: '/api/sitemaps/cricket-score',
      },
      {
        source: '/trending-chennai-sitemap.xml',
        destination: '/api/sitemaps/trending-chennai',
      },
    ]
  },
  reactStrictMode: true,
  redirects,
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
