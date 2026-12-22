import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import {
  SEARCH_COLLECTIONS,
  SEARCH_LIMIT_PER_COLLECTION,
} from '../src/app/(frontend)/search/search.config'
import { extractImageUrl } from '../src/utilities/aiSearchIndexer'

async function run() {
  const payload = await getPayload({ config })
  const pool = (payload as any)?.db?.pool ?? (payload as any)?.db?.pg?.pool
  if (!pool) throw new Error('Postgres pool not found')

  let updated = 0
  let skipped = 0

  for (const collection of SEARCH_COLLECTIONS) {
    const res = await payload.find({
      collection,
      limit: SEARCH_LIMIT_PER_COLLECTION,
      depth: 1,
      pagination: false,
    })

    for (const doc of res.docs as any[]) {
      const imageUrl = extractImageUrl(doc)
      if (!imageUrl) {
        skipped++
        continue
      }

      await pool.query(
        `UPDATE search_index
         SET image_url = $1, updated_at = NOW()
         WHERE source_collection = $2 AND doc_id = $3`,
        [imageUrl, collection, String(doc.id)],
      )
      updated++
    }
  }

  console.log({ updated, skipped })
  process.exit(0)
}

run().catch((err) => {
  console.error('[BACKFILL IMAGES FAILED]', err)
  process.exit(1)
})