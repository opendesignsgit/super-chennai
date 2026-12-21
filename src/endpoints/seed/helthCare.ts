import type { Endpoint } from 'payload'
import { healthcareSectionsSeedData } from '@/blocks/InnerPage/SharedBlocks/HealthCareHospitals/data/helthCare'

export const seedCuisineBlockEndpoint: Endpoint = {
  path: '/seed-cuisine-block',
  method: 'post',
  handler: async (req) => {
    console.log('--- [SEED API] HIT /api/seed-cuisine-block ---')

    try {
      console.log('[SEED API] User:', req.user?.id ?? 'NO USER')
      if (!req.user) {
        return Response.json({ error: 'Unauthorized' }, { status: 401 })
      }

      
      const body =
        typeof req.json === 'function' ? await req.json().catch(() => ({})) : {}
      console.log('[SEED API] Body:', body)

      const { collection = 'pages', docId, blockIndex = 0 } = body as {
        collection?: string
        docId?: string | number
        blockIndex?: number
      }

      if (!docId) {
        console.log('[SEED API] ERROR: docId missing')
        return Response.json({ error: 'docId is required' }, { status: 400 })
      }

      console.log('[SEED API] Fetching doc:', { collection, docId, blockIndex })
      const doc = await req.payload.findByID({
        collection: collection as any,
        id: docId,
        depth: 0,
      })

      const layout = Array.isArray((doc as any).layout) ? [...(doc as any).layout] : []
      console.log(
        '[SEED API] Layout blockTypes:',
        layout.map((b: any, i: number) => `${i}: ${b?.blockType}`),
      )

      const target = layout[blockIndex]

      if (!target || target.blockType !== 'HealthCareHospitalsBlock') {
        return Response.json(
          {
            error: !target
              ? `Block at index ${blockIndex} is not saved yet (layout has ${layout.length} saved block(s)). Please click Save on the page first, then Seed.`
              : `Target block at index ${blockIndex} is "${target.blockType}", expected "HealthCareHospitalsBlock"`,
          },
          { status: 400 },
        )
      }

      // Already seeded guard — block re-seeding
      if (Array.isArray(target.categories) && target.categories.length > 0) {
        console.log(
          '[SEED API] BLOCKED: Already seeded with',
          target.categories.length,
          'categories',
        )
        return Response.json(
          {
            error: `Already seeded (${target.categories.length} categories found). Access denied to prevent overwriting existing data.`,
          },
          { status: 409 },
        )
      }

      console.log(
        '[SEED API] Seed data count:',
        healthcareSectionsSeedData.length,
        'first category places:',
        healthcareSectionsSeedData[0]?.places?.length,
      )

      layout[blockIndex] = {
        ...target,
        categories: healthcareSectionsSeedData,
      }

      await req.payload.update({
        collection: collection as any,
        id: docId,
        data: { layout } as any,
      })

      console.log('[SEED API] SUCCESS!')
      return Response.json({
        ok: true,
        seededCategories: healthcareSectionsSeedData.length,
      })
    } catch (err: any) {
      console.error('[SEED API] CRASH:', err)
      return Response.json(
        { error: err?.message || 'Internal Server Error' },
        { status: 500 },
      )
    }
  },
}