import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from 'src/payload.config'
import { unstable_cache } from 'next/cache'

const getBlogSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const rawUrl =
      process.env.NEXT_PUBLIC_SERVER_URL ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      'https://example.com'
    const SITE_URL = rawUrl.replace(/\/+$/, '')

    const results = await payload.find({
      collection: 'posts',
      overrideAccess: false,
      draft: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      where: {
        _status: {
          equals: 'published',
        },
      },
      select: {
        slug: true,
        updatedAt: true,
      },
    })

    const dateFallback = new Date().toISOString()
    const seen = new Set<string>()
    const sitemap: { loc: string; lastmod: string }[] = [
      {
        loc: `${SITE_URL}/blog`,
        lastmod: dateFallback,
      },
    ]

    for (const doc of results.docs || []) {
      const slug = doc?.slug?.trim()
      if (!slug || seen.has(slug)) continue
      seen.add(slug)

      sitemap.push({
        loc: `${SITE_URL}/blog/${slug}`,
        lastmod: doc.updatedAt || dateFallback,
      })
    }

    return sitemap
  },
  ['blog-sitemap'],
  {
    tags: ['blog-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getBlogSitemap()
  return getServerSideSitemap(sitemap)
}