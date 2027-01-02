import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { VISIT_LAYOUT_BLOCKS } from '@/blocks/registry'

const DRY_RUN = !process.argv.includes('--apply')
const STRIP_UNSUPPORTED = process.argv.includes('--strip-unsupported')
const TARGET_COLLECTION = 'visit'

const TARGET_VISIT_SLUGS = [
  'hotel-accommodation-in-chennai',
  'restaurants-in-chennai',
  'things-to-do-in-chennai',
  'places-to-visit-in-chennai',
  'chennai-itinerary',
  'hidden-places-in-chennai',
  'shopping-areas-in-chennai',
  'travels-chennai',
  'wellness-centres-in-chennai',
  'events-in-chennai',
  'conferences-in-chennai',
] as const

const ALLOWED_VISIT_BLOCK_SLUGS = new Set<string>(
  (VISIT_LAYOUT_BLOCKS || [])
    .map((block: any) => block?.slug || block?.config?.slug)
    .filter((slug): slug is string => typeof slug === 'string' && slug.length > 0),
)

function stripNestedIds(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => stripNestedIds(item))
  }

  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>

    // Preserve upload/relationship objects that only carry { relationTo, value }
    if (Object.keys(obj).length === 2 && 'relationTo' in obj && 'value' in obj) {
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

function sanitizeDocForTarget(doc: Record<string, any>, filteredLayout: unknown[]) {
  const {
    id: _id,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    _status,
    content: _content, // Omit because 'visit' doesn't have a richText `content` field
    layout: _layout,
    ...rest
  } = doc

  const cleaned = stripNestedIds({
    ...rest,
    layout: filteredLayout,
  }) as Record<string, any>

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
    limit: 100,
    pagination: false,
    overrideAccess: true,
    where: {
      slug: {
        in: [...TARGET_VISIT_SLUGS],
      },
    },
  })

  const foundSlugs = new Set<string>()
  const usedBlockTypesAcrossTargets = new Set<string>()
  const missingBlocksByPage: Record<string, string[]> = {}
  const allMissingBlocks = new Set<string>()

  let created = 0
  let updated = 0
  let skipped = 0
  let failed = 0

  for (const page of pagesRes.docs) {
    const slug = typeof page.slug === 'string' ? page.slug.trim() : ''
    if (!slug) continue
    foundSlugs.add(slug)

    const rawLayout = Array.isArray(page.layout) ? page.layout : []
    const pageMissingBlocks: string[] = []

    for (const block of rawLayout) {
      const blockType = (block as Record<string, unknown>)?.blockType
      if (typeof blockType !== 'string') continue

      usedBlockTypesAcrossTargets.add(blockType)

      if (!ALLOWED_VISIT_BLOCK_SLUGS.has(blockType)) {
        if (!pageMissingBlocks.includes(blockType)) pageMissingBlocks.push(blockType)
        allMissingBlocks.add(blockType)
      }
    }

    if (pageMissingBlocks.length > 0) {
      missingBlocksByPage[slug] = pageMissingBlocks
    }

    if (pageMissingBlocks.length > 0 && !STRIP_UNSUPPORTED) {
      skipped++
      console.log(
        `[MISSING BLOCKS -> SKIPPED] ${TARGET_COLLECTION}/${slug} | missing in VISIT_LAYOUT_BLOCKS: ${pageMissingBlocks.join(', ')}`,
      )
      continue
    }

    const layoutToCopy = STRIP_UNSUPPORTED
      ? rawLayout.filter((block: any) => ALLOWED_VISIT_BLOCK_SLUGS.has(block?.blockType))
      : rawLayout

    try {
      const existing = await payload.find({
        collection: TARGET_COLLECTION as any,
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 0,
        overrideAccess: true,
      })

      const data = sanitizeDocForTarget(page as unknown as Record<string, any>, layoutToCopy)

      if (DRY_RUN) {
        console.log(
          `[DRY-RUN] ${existing.docs[0] ? 'UPDATE' : 'CREATE'} ${TARGET_COLLECTION}/${slug} (blocks: ${layoutToCopy.length})`,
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

  const notFoundInPages = TARGET_VISIT_SLUGS.filter((s) => !foundSlugs.has(s))

  const unusedInVisitRegistry = Array.from(ALLOWED_VISIT_BLOCK_SLUGS)
    .filter((blockSlug) => !usedBlockTypesAcrossTargets.has(blockSlug))
    .sort()

  console.log('\n================ SUMMARY REPORT ================')
  console.log({
    mode: DRY_RUN ? 'dry-run' : 'applied',
    targetCollection: TARGET_COLLECTION,
    policy: STRIP_UNSUPPORTED ? 'strip-unsupported' : 'skip-if-missing',
    targetCount: TARGET_VISIT_SLUGS.length,
    foundInPages: foundSlugs.size,
    created,
    updated,
    skipped,
    failed,
  })

  if (notFoundInPages.length > 0) {
    console.log('\n❌ SLUGS NOT FOUND IN PAGES COLLECTION:')
    notFoundInPages.forEach((s) => console.log(`  - ${s}`))
  }

  if (allMissingBlocks.size > 0) {
    console.log('\n⚠️ MISSING BLOCKS (add these to VISIT_LAYOUT_BLOCKS):')
    Array.from(allMissingBlocks)
      .sort()
      .forEach((b) => console.log(`  - ${b}`))

    console.log('\n📄 MISSING BLOCKS BY PAGE:')
    for (const [slug, blocks] of Object.entries(missingBlocksByPage)) {
      console.log(`  - ${slug}: ${blocks.join(', ')}`)
    }
  } else {
    console.log('\n✅ All blocks used by these 11 pages are present in VISIT_LAYOUT_BLOCKS!')
  }

  console.log(
    `\n🧹 UNUSED / UNWANTED BLOCKS IN VISIT_LAYOUT_BLOCKS (${unusedInVisitRegistry.length} not used by these 11 pages):`,
  )
  unusedInVisitRegistry.forEach((b) => console.log(`  - ${b}`))
  console.log('================================================\n')

  process.exit(failed > 0 ? 1 : 0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})