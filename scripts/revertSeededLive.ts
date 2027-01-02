import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const DRY_RUN = !process.argv.includes('--apply')

async function run() {
  const payload = await getPayload({ config })

  const pagesRes = await payload.find({
    collection: 'pages',
    draft: false,
    depth: 0,
    limit: 1000,
    pagination: false,
    overrideAccess: true,
    select: { slug: true },
  })

  const pageSlugs = new Set(
    pagesRes.docs
      .map((d) => (typeof d.slug === 'string' ? d.slug.trim() : ''))
      .filter((s) => s && s !== 'home' && s !== 'live'),
  )

  const liveRes = await payload.find({
    collection: 'live',
    draft: true,
    depth: 0,
    limit: 1000,
    pagination: false,
    overrideAccess: true,
    select: { slug: true },
  })

  const targets = liveRes.docs.filter((doc) => {
    const slug = typeof doc.slug === 'string' ? doc.slug.trim() : ''
    return slug && slug !== 'live' && pageSlugs.has(slug)
  })

  console.log(`[${DRY_RUN ? 'DRY-RUN' : 'APPLY'}] Matching seeded live docs: ${targets.length}`)
  for (const doc of targets) {
    console.log(`  - live/${doc.slug} (id: ${doc.id})`)
  }

  if (DRY_RUN) {
    console.log('\nRun with --apply to delete these docs.')
    process.exit(0)
  }

  let deleted = 0
  let failed = 0

  for (const doc of targets) {
    try {
      await payload.delete({
        collection: 'live',
        id: doc.id,
        overrideAccess: true,
        context: { disableRevalidate: true },
      })
      deleted++
      console.log(`[DELETED] live/${doc.slug}`)
    } catch (err: any) {
      failed++
      console.error(`[FAILED] live/${doc.slug}:`, err?.message || err)
    }
  }

  console.log({ deleted, failed })
  process.exit(failed > 0 ? 1 : 0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})