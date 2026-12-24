// import 'dotenv/config'
// import { getPayload } from 'payload'
// import config from '../src/payload.config'

// const DRY_RUN = !process.argv.includes('--apply')

// // Recursively remove Payload internal row/block `id` fields?
// // Note: Keeping `id` on nested media/relations is needed; only strip doc-level metadata.
// function sanitizeDocForCreate(doc: Record<string, any>) {
//   const {
//     id: _id,
//     createdAt: _createdAt,
//     updatedAt: _updatedAt,
//     _status,
//     ...rest
//   } = doc

//   return {
//     ...rest,
//     _status: _status || 'published',
//     publishedAt: doc.publishedAt || new Date().toISOString(),
//   }
// }

// async function run() {
//   const payload = await getPayload({ config })

//   const pagesRes = await payload.find({
//     collection: 'pages',
//     draft: false,
//     depth: 0, // Important: keep upload/relationship IDs as raw IDs, not populated objects
//     limit: 1000,
//     pagination: false,
//     overrideAccess: true,
//     where: {
//       _status: {
//         equals: 'published',
//       },
//     },
//   })

//   let created = 0
//   let updated = 0
//   let failed = 0

//   for (const page of pagesRes.docs) {
//     const slug = typeof page.slug === 'string' ? page.slug.trim() : ''
//     if (!slug || slug === 'home' || slug === 'live') continue

//     try {
//       const existing = await payload.find({
//         collection: 'live',
//         where: { slug: { equals: slug } },
//         limit: 1,
//         depth: 0,
//         overrideAccess: true,
//       })

//       const data = sanitizeDocForCreate(page as unknown as Record<string, any>)

//       if (DRY_RUN) {
//         console.log(
//           `[DRY-RUN] ${existing.docs[0] ? 'UPDATE' : 'CREATE'} live/${slug} (blocks: ${Array.isArray(page.layout) ? page.layout.length : 0})`,
//         )
//         continue
//       }

//       if (existing.docs[0]) {
//         await payload.update({
//           collection: 'live',
//           id: existing.docs[0].id,
//           data: data as any,
//           overrideAccess: true,
//           context: { disableRevalidate: true },
//         })
//         updated++
//         console.log(`[UPDATED] live/${slug}`)
//       } else {
//         await payload.create({
//           collection: 'live',
//           data: data as any,
//           overrideAccess: true,
//           context: { disableRevalidate: true },
//         })
//         created++
//         console.log(`[CREATED] live/${slug}`)
//       }
//     } catch (err: any) {
//       failed++
//       console.error(`[FAILED] live/${slug}:`, err?.message || err)
//     }
//   }

//   console.log({
//     mode: DRY_RUN ? 'dry-run' : 'applied',
//     totalFetched: pagesRes.docs.length,
//     created,
//     updated,
//     failed,
//   })

//   process.exit(failed > 0 ? 1 : 0)
// }

// run().catch((err) => {
//   console.error(err)
//   process.exit(1)
// })

import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const DRY_RUN = !process.argv.includes('--apply')

function stripNestedIds(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => stripNestedIds(item))
  }

  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>

    // Preserve upload/relationship objects that only carry { relationTo, value }
    if (
      Object.keys(obj).length === 2 &&
      'relationTo' in obj &&
      'value' in obj
    ) {
      return {
        relationTo: obj.relationTo,
        value: stripNestedIds(obj.value),
      }
    }

    const out: Record<string, unknown> = {}
    for (const [key, val] of Object.entries(obj)) {
      if (key === 'id') continue
      out[key] = stripNestedIds(val)
    }
    return out
  }

  return value
}

function sanitizeDocForCreate(doc: Record<string, any>) {
  const {
    id: _id,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    _status,
    ...rest
  } = doc

  const cleaned = stripNestedIds(rest) as Record<string, any>

  return {
    ...cleaned,
    _status: _status || 'published',
    publishedAt: doc.publishedAt || new Date().toISOString(),
  }
}

async function run() {
  const payload = await getPayload({ config })

  const pagesRes = await payload.find({
    collection: 'pages',
    draft: false,
    depth: 0, // Keep upload/relationship IDs as raw IDs, not populated objects
    limit: 1000,
    pagination: false,
    overrideAccess: true,
    where: {
      _status: {
        equals: 'published',
      },
    },
  })

  let created = 0
  let updated = 0
  let failed = 0

  for (const page of pagesRes.docs) {
    const slug = typeof page.slug === 'string' ? page.slug.trim() : ''
    if (!slug || slug === 'home' || slug === 'live') continue

    try {
      const existing = await payload.find({
        collection: 'live',
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 0,
        overrideAccess: true,
      })

      const data = sanitizeDocForCreate(page as unknown as Record<string, any>)

      if (DRY_RUN) {
        console.log(
          `[DRY-RUN] ${existing.docs[0] ? 'UPDATE' : 'CREATE'} live/${slug} (blocks: ${Array.isArray(page.layout) ? page.layout.length : 0})`,
        )
        continue
      }

      if (existing.docs[0]) {
        await payload.update({
          collection: 'live',
          id: existing.docs[0].id,
          data: data as any,
          overrideAccess: true,
          context: { disableRevalidate: true },
        })
        updated++
        console.log(`[UPDATED] live/${slug}`)
      } else {
        await payload.create({
          collection: 'live',
          data: data as any,
          overrideAccess: true,
          context: { disableRevalidate: true },
        })
        created++
        console.log(`[CREATED] live/${slug}`)
      }
    } catch (err: any) {
      failed++
      console.error(`[FAILED] live/${slug}:`, err?.message || err)
    }
  }

  console.log({
    mode: DRY_RUN ? 'dry-run' : 'applied',
    totalFetched: pagesRes.docs.length,
    created,
    updated,
    failed,
  })

  process.exit(failed > 0 ? 1 : 0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})