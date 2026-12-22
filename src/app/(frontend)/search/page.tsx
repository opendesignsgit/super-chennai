import { getPayload } from 'payload'
import configPromise from 'src/payload.config'
import './style.css'
import { Card, CardPostData } from './Components/SearchCards'
import SearchBanner from './Components/SearchBanner'
import {
  MIN_QUERY_LENGTH,
  SEARCH_COLLECTIONS,
  SEARCH_LIMIT_PER_COLLECTION,
  SEARCH_SELECT,
} from './search.config'
import { rankSearchDocs } from './search.scorer'
import {
  fetchGoogleRelatedResults,
  generateAIOverview,
  searchPostgresHybrid,
  type WebRelatedItem,
} from './search.ai'
import AIOverviewChat from './Components/AIOverviewChat'

type Args = {
  searchParams: Promise<{ q?: string }>
}

function getPgPool(payload: any) {
  return payload?.db?.pool ?? payload?.db?.pg?.pool ?? null
}

async function getFallbackPayloadDocs(query: string): Promise<CardPostData[]> {
  const payload = await getPayload({ config: configPromise })

  const results = await Promise.all(
    SEARCH_COLLECTIONS.map(async (collection) => {
      const res = await payload.find({
        collection,
        limit: SEARCH_LIMIT_PER_COLLECTION,
        depth: 1,
        pagination: false,
        select: SEARCH_SELECT,
      })

      return res.docs.map(
        (doc: any): CardPostData => ({
          id: String(doc.id ?? ''),
          collection,
          slug: String(doc.slug ?? ''),
          title: String(doc.title ?? ''),
          categories: Array.isArray(doc.categories) ? doc.categories : [],
          meta: doc.meta ?? {},
          content: doc.content ?? null,
          layout: doc.layout ?? null,
        }),
      )
    }),
  )

  return rankSearchDocs(results.flat(), query)
}

export default async function Page({ searchParams }: Args) {
  const { q } = await searchParams
  const query = q?.trim() ?? ''

  if (query.length < MIN_QUERY_LENGTH) {
    return <div className="container mt-10">Search query too short</div>
  }

  const payload = await getPayload({ config: configPromise })
  const pool = getPgPool(payload)

  let docs: CardPostData[] = []

  if (pool && process.env.GEMINI_API_KEY) {
    try {
      const pgRows = await searchPostgresHybrid(pool, query, 20)
    docs = pgRows.map(
  (row: any): CardPostData => ({
    id: String(row.id ?? ''),
    collection: String(row.collection ?? ''),
    slug: String(row.slug ?? ''),
    title: String(row.title ?? ''),
    meta: {
      description: String(row.snippet ?? ''),
      ...(row.image_url ? { image: { url: String(row.image_url) } } : {}),
    },
  }),
)
    } catch (err) {
      console.error('[SEARCH] pgvector failed, falling back to Payload scan:', err)
      docs = await getFallbackPayloadDocs(query)
    }
  } else {
    docs = await getFallbackPayloadDocs(query)
  }

  const [aiOverview, relatedWebResults]: [string | null, WebRelatedItem[]] = await Promise.all([
    generateAIOverview(query, docs).catch(() => null),
    fetchGoogleRelatedResults(query).catch(() => []),
  ])

  return (
    <div>
      <SearchBanner query={query} />
      <div className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">    
        {/* {aiOverview && (
          <section className="rounded-2xl border border-[#a34493]/30 bg-gradient-to-br from-[#140b24] via-[#24103a] to-[#3b1556] p-5 text-white shadow-[0_12px_32px_rgba(163,68,147,0.16)]">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-fuchsia-300">
              <span>✦</span>
              <span>Super Chennai AI Overview</span>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-white/95 sm:text-[15px]">
              {aiOverview}
            </p>

            {docs.length > 0 && (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {docs.slice(0, 4).map((doc) => {
                  const base =
                    doc.collection === 'posts'
                      ? 'blog'
                      : doc.collection === 'events'
                        ? 'chennai-events'
                        : doc.collection === 'pages'
                          ? ''
                          : doc.collection
                  const cleanSlug = (doc.slug || '').replace(/^\/+/, '')
                  const href = base ? `/${base}/${cleanSlug}` : `/${cleanSlug}`
                  const imgUrl = (doc as any)?.meta?.image?.url ?? null

                  return (
                    <a
                      key={`ai-chip-${doc.collection}-${doc.slug}-${doc.id}`}
                      href={href}
                      className="group flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-2 backdrop-blur-sm transition-all hover:border-fuchsia-300/60 hover:bg-white/20"
                    >
                      {imgUrl ? (
                        <img
                          src={imgUrl}
                          alt={doc.title}
                          className="h-12 w-12 shrink-0 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[10px] font-semibold text-fuchsia-200">
                          SC
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-white group-hover:text-fuchsia-200">
                          {doc.title}
                        </p>
                        <span className="text-[10px] uppercase tracking-wider text-fuchsia-300/90">
                          {doc.collection} →
                        </span>
                      </div>
                    </a>
                  )
                })}
              </div>
            )}
          </section>
        )} */}
        {aiOverview && <AIOverviewChat query={query} initialOverview={aiOverview} docs={docs} />}
        {/* Primary Results: Super Chennai DB */}
        {docs.length > 0 ? (
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                From Super Chennai{' '}
                <span className="text-sm font-normal text-slate-500">({docs.length})</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {docs.map((doc) => (
                <Card key={`${doc.collection}-${doc.slug}-${doc.id ?? ''}`} doc={doc} />
              ))}
            </div>
          </section>
        ) : (
          <div className="workIntro mt-10">
            <h3>No results found for &ldquo;{query}&rdquo;</h3>
            <p>Try different keywords.</p>
          </div>
        )}
        {relatedWebResults.length > 0 && (
          <section className="border-t border-slate-200 pt-8 pb-12">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Related from the Web</h2>
              <p className="text-xs text-slate-500">
                External Chennai results related to &ldquo;{query}&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {relatedWebResults.map((item, idx) => (
                <a
                  key={`${item.link}-${idx}`}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-[#a34493]/50 hover:shadow-md"
                >
                  <div>
                    <h3 className="line-clamp-1 text-sm font-semibold text-slate-900 group-hover:text-[#a34493]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                      {item.snippet}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#a34493]">
                    Visit source →
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}