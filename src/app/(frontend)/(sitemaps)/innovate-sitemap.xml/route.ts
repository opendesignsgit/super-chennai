import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from 'src/payload.config'
import { unstable_cache } from 'next/cache'

const getInnovateSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const rawUrl =
      process.env.NEXT_PUBLIC_SERVER_URL ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      'https://example.com'
    const SITE_URL = rawUrl.replace(/\/+$/, '')

    const [innovateRes, pagesRes] = await Promise.all([
      payload.find({
        collection: 'innovate',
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
          slug: { not_in: ['home', 'innovate'] },
        },
        select: { slug: true, updatedAt: true },
      }),
    ])

    const dateFallback = new Date().toISOString()
    const seen = new Set<string>()
    const sitemap: { loc: string; lastmod: string }[] = []

    for (const doc of [...innovateRes.docs, ...pagesRes.docs]) {
      const slug = doc?.slug?.trim()
      if (!slug || seen.has(slug)) continue
      seen.add(slug)

      sitemap.push({
        loc: `${SITE_URL}/innovate/${slug}`,
        lastmod: doc.updatedAt || dateFallback,
      })
    }

    return sitemap
  },
  ['innovate-sitemap'],
  {
    tags: ['innovate-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getInnovateSitemap()
  return getServerSideSitemap(sitemap)
}