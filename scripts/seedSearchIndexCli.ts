// import 'dotenv/config'
// import { getPayload } from 'payload'
// import config from '../src/payload.config'
// import {
//   SEARCH_COLLECTIONS,
//   SEARCH_LIMIT_PER_COLLECTION,
//   SEARCH_SELECT,
// } from '../src/app/(frontend)/search/search.config'
// import { indexDocumentToPostgres } from '../src/utilities/aiSearchIndexer'

// const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// async function run() {
//   const payload = await getPayload({ config })
//   const pool = (payload as any)?.db?.pool ?? (payload as any)?.db?.pg?.pool
//   if (!pool) throw new Error('Postgres pool not found')

//   // Load already-embedded keys so re-runs skip completed docs
//   const existing = await pool.query(
//     `SELECT source_collection, doc_id FROM search_index WHERE embedding IS NOT NULL`,
//   )
//   const doneSet = new Set<string>(
//     existing.rows.map((r: any) => `${r.source_collection}:${String(r.doc_id)}`),
//   )

//   let indexed = 0
//   let skipped = 0
//   let failed = 0

//   for (const collection of SEARCH_COLLECTIONS) {
//     const res = await payload.find({
//       collection,
//       limit: SEARCH_LIMIT_PER_COLLECTION,
//       depth: 0,
//       pagination: false,
//       select: SEARCH_SELECT,
//     })

//     for (const doc of res.docs) {
//       const key = `${collection}:${String(doc.id)}`
//       if (doneSet.has(key)) {
//         skipped++
//         continue
//       }

//       try {
//         await indexDocumentToPostgres(pool, collection, doc)
//         indexed++
//         await sleep(400) // pace requests for Free Tier TPM
//       } catch (err) {
//         failed++
//         console.error(`Failed ${collection}/${doc.id}:`, err)
//       }
//     }
//   }

//   console.log({ indexed, skipped, failed })
//   process.exit(0)
// }

// run()

// // // src/scripts/seedSearchIndexCli.ts
// // import 'dotenv/config'
// // import { getPayload } from 'payload'
// // import config from '../src/payload.config'
// // import {
// //   SEARCH_COLLECTIONS,
// //   SEARCH_LIMIT_PER_COLLECTION,
// //   SEARCH_SELECT,
// // } from '../src/app/(frontend)/search/search.config'
// // import { indexDocumentToPostgres } from '../src/utilities/aiSearchIndexer'

// // async function run() {
// //   const payload = await getPayload({ config })
// //   const pool = (payload as any)?.db?.pool ?? (payload as any)?.db?.pg?.pool
// //   if (!pool) throw new Error('Postgres pool not found')

// //   let indexed = 0
// //   let failed = 0

// //   for (const collection of SEARCH_COLLECTIONS) {
// //     const res = await payload.find({
// //       collection,
// //       limit: SEARCH_LIMIT_PER_COLLECTION,
// //       depth: 0,
// //       pagination: false,
// //       select: SEARCH_SELECT,
// //     })

// //     for (const doc of res.docs) {
// //       try {
// //         await indexDocumentToPostgres(pool, collection, doc)
// //         indexed++
// //       } catch (err) {
// //         failed++
// //         console.error(`Failed ${collection}/${doc.id}:`, err)
// //       }
// //     }
// //   }

// //   console.log({ indexed, failed })
// //   process.exit(0)
// // }

// // run()

import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import {
  SEARCH_COLLECTIONS,
  SEARCH_LIMIT_PER_COLLECTION,
  SEARCH_SELECT,
} from '../src/app/(frontend)/search/search.config'
import { indexDocumentToPostgres } from '../src/utilities/aiSearchIndexer'

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function ensureSearchIndexTable(pool: any): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS search_index (
      id BIGSERIAL PRIMARY KEY,
      source_collection TEXT NOT NULL,
      doc_id TEXT NOT NULL,
      slug TEXT NOT NULL,
      title TEXT NOT NULL,
      route_url TEXT NOT NULL,
      snippet TEXT,
      image_url TEXT,
      searchable_text TEXT NOT NULL,
      embedding JSONB,
      updated_at TIMESTAMPTZ DEFAULT NOW(),
      UNIQUE (source_collection, doc_id)
    );

    ALTER TABLE search_index
      ADD COLUMN IF NOT EXISTS image_url TEXT;

    CREATE INDEX IF NOT EXISTS search_index_fts_idx
      ON search_index USING GIN (to_tsvector('english', searchable_text));

    CREATE INDEX IF NOT EXISTS idx_search_index_collection_doc
      ON search_index (source_collection, doc_id);
  `)
}

async function run() {
  const payload = await getPayload({ config })
  const pool = (payload as any)?.db?.pool ?? (payload as any)?.db?.pg?.pool
  if (!pool) throw new Error('Postgres pool not found')

  await ensureSearchIndexTable(pool)

  const existing = await pool.query(
    `SELECT source_collection, doc_id
     FROM search_index
     WHERE embedding IS NOT NULL
       AND embedding::text <> '[]'
       AND embedding::text <> ''`,
  )
  const doneSet = new Set<string>(
    existing.rows.map((r: any) => `${r.source_collection}:${String(r.doc_id)}`),
  )

  let indexed = 0
  let skipped = 0
  let failed = 0

  for (const collection of SEARCH_COLLECTIONS) {
    const res = await payload.find({
      collection,
      limit: SEARCH_LIMIT_PER_COLLECTION,
      depth: 1,
      pagination: false,
      select: SEARCH_SELECT,
    })

    for (const doc of res.docs) {
      const key = `${collection}:${String(doc.id)}`
      if (doneSet.has(key)) {
        skipped++
        continue
      }

      try {
        await indexDocumentToPostgres(pool, collection, doc)
        indexed++
        await sleep(400)
      } catch (err) {
        failed++
        console.error(`Failed ${collection}/${doc.id}:`, err)
      }
    }
  }

  console.log({ indexed, skipped, failed })
  await pool.end?.()
  process.exit(failed > 0 ? 1 : 0)
}

run()
