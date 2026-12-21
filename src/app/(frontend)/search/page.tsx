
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

type Args = {
  searchParams: Promise<{ q?: string }>
}

export default async function Page({ searchParams }: Args) {
  const { q } = await searchParams
  const query = q?.trim() ?? ''

  if (query.length < MIN_QUERY_LENGTH) {
    return <div className="container mt-10">Search query too short</div>
  }

  const payload = await getPayload({ config: configPromise })

  const results = await Promise.all(
    SEARCH_COLLECTIONS.map(async (collection) => {
      const res = await payload.find({
        collection,
        limit: SEARCH_LIMIT_PER_COLLECTION,
        depth: 2,
        pagination: false,
        select: SEARCH_SELECT,
      })

      return res.docs.map(
        (doc: any): CardPostData => ({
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

  const sortedDocs = rankSearchDocs(results.flat(), query)

  return (
    <div>
      <SearchBanner query={query} />

      {sortedDocs.length > 0 ? (
        <div className="mx-auto mt-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedDocs.map((doc) => (
              <Card key={`${doc.collection}-${doc.slug}`} doc={doc} />
            ))}
          </div>
        </div>
      ) : (
        <div className="workIntro mt-10">
          <h3>No results found for &ldquo;{query}&rdquo;</h3>
          <p>Try different keywords.</p>
        </div>
      )}
    </div>
  )
}

