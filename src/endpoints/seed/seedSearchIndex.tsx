import type { Endpoint } from 'payload'
import {
  SEARCH_COLLECTIONS,
  SEARCH_LIMIT_PER_COLLECTION,
  SEARCH_SELECT,
} from '../../app/(frontend)/search/search.config'
import { indexDocumentToPostgres } from '../../utilities/aiSearchIndexer'

export const seedSearchIndexEndpoint: Endpoint = {
  path: '/seed-search-index',
  method: 'post',
  handler: async (req) => {
    try {
      if (!req.user) return Response.json({ error: 'Unauthorized' }, { status: 401 })
      const pool = (req.payload as any)?.db?.pool ?? (req.payload as any)?.db?.pg?.pool
      if (!pool) return Response.json({ error: 'Postgres pool not found' }, { status: 500 })

      let indexed = 0
      let failed = 0

      for (const collection of SEARCH_COLLECTIONS) {
        const res = await req.payload.find({
          collection,
          limit: SEARCH_LIMIT_PER_COLLECTION,
          depth: 0,
          pagination: false,
          select: SEARCH_SELECT,
        })

        for (const doc of res.docs) {
          try {
            await indexDocumentToPostgres(pool, collection, doc)
            indexed++
          } catch (err) {
            failed++
            console.error(`[SEED SEARCH INDEX] Failed ${collection}/${doc.id}:`, err)
          }
        }
      }

      return Response.json({ ok: true, indexed, failed })
    } catch (err: unknown) {
      return Response.json(
        { error: err instanceof Error ? err.message : 'Indexing failed' },
        { status: 500 },
      )
    }
  },
}