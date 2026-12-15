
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
        source: '/live/:slug',
        destination: '/:slug',
      },
      {
        source: '/visit/:slug',
        destination: '/:slug',
      },
      {
        source: '/invest/:slug',
        destination: '/:slug',
      },
      {
        source: '/work/:slug',
        destination: '/:slug',
      },
        {
        source: '/innovate/:slug',
        destination: '/:slug',
      },
      

      // Ungaloda matha 4 prefixes iruntha inga same format la add panikonga:
      // {
      //   source: '/<prefix>/:slug',
      //   destination: '/:slug',
      // },
    ]
  },
  reactStrictMode: true,
  redirects,
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
// import { withPayload } from '@payloadcms/next/withPayload'

// import redirects from './redirects.js'

// const NEXT_PUBLIC_SERVER_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
//   ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
//   : undefined || process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     remotePatterns: [
//       ...[NEXT_PUBLIC_SERVER_URL /* 'https://example.com' */].map((item) => {
//         const url = new URL(item)

//         return {
//           hostname: url.hostname,
//           protocol: url.protocol.replace(':', ''),
//         }
//       }),
//       {
//         protocol: 'https',
//         hostname: 'www.superchennai.com',
//       },
//       {
//         protocol: 'https',
//         hostname: 'demo.superchennai.com',
//       },
//        {
//         protocol: 'http',
//         hostname: 'localhost',
//         port: '3000',
//       },
//       // Instagram video thumbnail and video CDN domains
//       {
//         protocol: 'https',
//         hostname: 'scontent.cdninstagram.com',
//       },
//       {
//         protocol: 'https',
//         hostname: 'instagram.fmaa3-3.fna.fbcdn.net',
//       },
//       // Add more regions as needed, for example:
//       {
//         protocol: 'https',
//         hostname: 'instagram.fdel1-1.fna.fbcdn.net',
//       },
//     ],
//   },
//   async rewrites() {
//     return [
//       {
//         source: '/events-in-chennai/:slug',
//         destination: '/chennai-events/:slug',
//       },
//     ]
//   },
//   reactStrictMode: true,
//   redirects,
// }

// export default withPayload(nextConfig, { devBundleServerPackages: false })