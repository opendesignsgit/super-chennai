// import { getServerSideSitemap } from 'next-sitemap'
// import { getPayload } from 'payload'
// import config from 'src/payload.config'
// import { unstable_cache } from 'next/cache'

// const getLiveSitemap = unstable_cache(
//   async () => {
//     const payload = await getPayload({ config })
//     const SITE_URL =
//       process.env.NEXT_PUBLIC_SERVER_URL ||
//       process.env.VERCEL_PROJECT_PRODUCTION_URL ||
//       'https://example.com'

//     const results = await payload.find({
//       collection: 'live',
//       overrideAccess: false,
//       draft: false,
//       depth: 0,
//       limit: 1000,
//       pagination: false,
//       where: {
//         _status: {
//           equals: 'published',
//         },
//       },
//       select: {
//         slug: true,
//         updatedAt: true,
//       },
//     })

//     const dateFallback = new Date().toISOString()

//     const sitemap = results.docs
//       ? results.docs
//           .filter((doc) => Boolean(doc?.slug))
//           .map((doc) => ({
//             loc: `${SITE_URL}/live/${doc.slug}`,
//             lastmod: doc.updatedAt || dateFallback,
//           }))
//       : []

//     return sitemap
//   },
//   ['live-sitemap'],
//   {
//     tags: ['live-sitemap'],
//   },
// )

// export async function GET() {
//   const sitemap = await getLiveSitemap()

//   return getServerSideSitemap(sitemap)
// }

import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from 'src/payload.config'
import { unstable_cache } from 'next/cache'

const getLiveSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const rawUrl =
      process.env.NEXT_PUBLIC_SERVER_URL ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      'https://example.com'
    const SITE_URL = rawUrl.replace(/\/+$/, '')

    const [liveRes, pagesRes] = await Promise.all([
      payload.find({
        collection: 'live',
        overrideAccess: false,
        draft: false,
        depth: 0,
        limit: 1000,
        pagination: false,
        where: { _status: { equals: 'published' } },
        select: { slug: true, updatedAt: true },
      }),
      payload.find({
        collection: 'pages',
        overrideAccess: false,
        draft: false,
        depth: 0,
        limit: 1000,
        pagination: false,
        where: {
          _status: { equals: 'published' },
          slug: { not_in: ['home', 'live'] },
        },
        select: { slug: true, updatedAt: true },
      }),
    ])

    const dateFallback = new Date().toISOString()
    const seen = new Set<string>()
    const sitemap: { loc: string; lastmod: string }[] = []

    for (const doc of [...liveRes.docs, ...pagesRes.docs]) {
      const slug = doc?.slug?.trim()
      if (!slug || seen.has(slug)) continue
      seen.add(slug)

      sitemap.push({
        loc: `${SITE_URL}/live/${slug}`,
        lastmod: doc.updatedAt || dateFallback,
      })
    }

    return sitemap
  },
  ['live-sitemap'],
  {
    tags: ['live-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getLiveSitemap()
  return getServerSideSitemap(sitemap)
}