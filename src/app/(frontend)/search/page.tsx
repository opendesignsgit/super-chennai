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
import GlobalSearch from '@/blocks/HomePage/GlobalSearch/Component'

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
  const popularSearches = ['Events', 'Cafes', 'Places to Visit', 'Beaches', 'Food', 'Heritage']

  return (
    <div className="accaodomationBannerSection relative h-[860px] w-full overflow-hidden bg-gradient-to-br from-[#a34493] via-[#963f8b] to-[#742f6d] sm:h-[500px]">
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#f0b7e6]/20 blur-3xl" />

      <div className="accodoamationBannerContainer absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="accodoamationBannerText w-full max-w-2xl">
          <h3 className="mx-auto text-2xl font-normal tracking-tight text-white sm:text-3xl">
            Search query is too short
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm font-normal text-white/85">
            Enter at least {MIN_QUERY_LENGTH} characters to explore Chennai.
          </p>
        </div>

        <div className="notHomePageSearch flex w-full max-w-xl justify-center [&_.formsSection]:!m-0 [&_.formsSection]:flex [&_.formsSection]:w-full [&_.formsSection]:justify-center [&_.searchInputFormbanner]:!m-0 [&_.searchInputFormbanner]:mx-auto [&_.searchInputFormbanner]:w-full [&_.searchInputForm]:mx-auto [&_.searchInputForm]:w-full">
          <GlobalSearch placeholderText="Explore Chennai" buttonText="Search" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {popularSearches.map((term) => (
            <a
              key={term}
              href={`/search?q=${encodeURIComponent(term)}`}
              className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-normal text-white backdrop-blur-sm transition hover:bg-white/25"
            >
              {term}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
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
       
        {aiOverview && <AIOverviewChat query={query} initialOverview={aiOverview} docs={docs} />}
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