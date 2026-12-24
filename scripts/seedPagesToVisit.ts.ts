import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const DRY_RUN = !process.argv.includes('--apply')
const TARGET_COLLECTION = 'visit' 

const SKIP_SLUGS = new Set(['home', 'live', 'visit', 'invest'])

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

function sanitizeDocForTarget(doc: Record<string, any>) {
  const {
    id: _id,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    _status,
    content: _content, // Omit if target collection (like 'visit') doesn't have a richText `content` field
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
    depth: 0,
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
    if (!slug || SKIP_SLUGS.has(slug)) continue

    try {
      const existing = await payload.find({
        collection: TARGET_COLLECTION as any,
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 0,
        overrideAccess: true,
      })

      const data = sanitizeDocForTarget(page as unknown as Record<string, any>)

      if (DRY_RUN) {
        console.log(
          `[DRY-RUN] ${existing.docs[0] ? 'UPDATE' : 'CREATE'} ${TARGET_COLLECTION}/${slug} (blocks: ${Array.isArray(page.layout) ? page.layout.length : 0})`,
        )
        continue
      }

      if (existing.docs[0]) {
        await payload.update({
          collection: TARGET_COLLECTION as any,
          id: existing.docs[0].id,
          data: data as any,
          overrideAccess: true,
          context: { disableRevalidate: true },
        })
        updated++
        console.log(`[UPDATED] ${TARGET_COLLECTION}/${slug}`)
      } else {
        await payload.create({
          collection: TARGET_COLLECTION as any,
          data: data as any,
          overrideAccess: true,
          context: { disableRevalidate: true },
        })
        created++
        console.log(`[CREATED] ${TARGET_COLLECTION}/${slug}`)
      }
    } catch (err: any) {
      failed++
      const title = (page as any)?.title ?? slug
      console.error(`[FAILED] ${TARGET_COLLECTION}/${slug} (${title}):`, err?.message || err)
    }
  }

  console.log({
    mode: DRY_RUN ? 'dry-run' : 'applied',
    targetCollection: TARGET_COLLECTION,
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