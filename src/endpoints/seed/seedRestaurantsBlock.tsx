

import { cuisineSectionsSeedData } from '@/blocks/InnerPage/SharedBlocks/RestaurantsSection/data/cuisineSections'
import type { Endpoint } from 'payload'

type SeedLocation = { name?: string; label?: string; link?: string }
type SeedPlace = {
  name: string
  desc?: string
  description?: string
  subDescription?: string
  date?: string
  locations?: SeedLocation[]
}
type SeedCategory = {
  category?: string
  title?: string
  places?: SeedPlace[]
  points?: SeedPlace[]
}

function mapSeedToRestaurantSections(data: SeedCategory[]) {
  return data.map((item) => {
    const rawPoints = item.points ?? item.places ?? []
    return {
      title: item.title ?? item.category ?? 'Untitled Section',
      points: rawPoints.map((pt) => {
        const descText = pt.description ?? pt.desc ?? ''
        const [firstPart, ...restParts] = descText.split('\n\n')
        return {
          name: pt.name,
          date: pt.date ?? '',
          description: firstPart || descText,
          subDescription: pt.subDescription ?? (restParts.length ? restParts.join('\n\n') : ''),
          locations: (pt.locations ?? []).map((loc) => ({
            label: (loc.label ?? loc.name ?? '').trim(),
            link: (loc.link ?? '').trim(),
          })),
        }
      }),
    }
  })
}

export const seedRestaurantsBlockEndpoint: Endpoint = {
  path: '/seed-restaurants-block',
  method: 'post',
  handler: async (req) => {
    console.log('--- [SEED RESTAURANTS API] HIT /api/seed-restaurants-block ---')

    try {
      if (!req.user) {
        return Response.json({ error: 'Unauthorized' }, { status: 401 })
      }

      const body = typeof req.json === 'function' ? await req.json().catch(() => ({})) : {}

      const {
        collection = 'pages',
        docId,
        blockIndex = 0,
      } = body as {
        collection?: string
        docId?: string | number
        blockIndex?: number
      }

      if (!docId) {
        return Response.json({ error: 'docId is required' }, { status: 400 })
      }

      const doc = await req.payload.findByID({
        collection: collection as any,
        id: docId,
        depth: 0,
      })

      const layout = Array.isArray((doc as any).layout) ? [...(doc as any).layout] : []
      const target = layout[blockIndex]

      if (!target || target.blockType !== 'restaurantsBlock') {
        return Response.json(
          {
            error: !target
              ? `Block at index ${blockIndex} is not saved yet (layout has ${layout.length} saved block(s)). Please click Save on the page first, then Seed.`
              : `Target block at index ${blockIndex} is "${target.blockType}", expected "restaurantsBlock"`,
          },
          { status: 400 },
        )
      }
      if (Array.isArray(target.sections) && target.sections.length > 0) {
        return Response.json(
          {
            error: 'Already seeded! Existing data cannot be overwritten.',
          },
          { status: 409 },
        )
      }
      if (Array.isArray(target.sections) && target.sections.length > 0) {
        return Response.json(
          {
            error: 'Already seeded! Existing data cannot be overwritten.',
          },
          { status: 409 },
        )
      }

      const mappedSections = mapSeedToRestaurantSections(
        cuisineSectionsSeedData as unknown as SeedCategory[],
      )

      layout[blockIndex] = {
        ...target,
        heading: target.heading || 'Notable Restaurants in Chennai',
        newBatchDays: target.newBatchDays ?? 30,
        sections: mappedSections,
      }

      await req.payload.update({
        collection: collection as any,
        id: docId,
        data: { layout } as any,
      })

      const totalPoints = mappedSections.reduce((sum, sec) => sum + (sec.points?.length ?? 0), 0)

      return Response.json({
        ok: true,
        seededSections: mappedSections.length,
        seededRestaurants: totalPoints,
      })
    } catch (err: unknown) {
      console.error('[SEED RESTAURANTS API] CRASH:', err)
      const message = err instanceof Error ? err.message : 'Internal Server Error'
      return Response.json({ error: message }, { status: 500 })
    }
  },
}
