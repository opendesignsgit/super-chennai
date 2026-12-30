import PageBody from '@/components/Page/PageBody'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'
import { cache } from 'react'
import { RenderBlocks } from 'src/blocks/RenderBlocks'
import { LivePreviewListener } from 'src/components/LivePreviewListener'
import { PayloadRedirects } from 'src/components/PayloadRedirects'
import { RenderHero } from 'src/heros/RenderHero'
import configPromise from 'src/payload.config'
import { generateMeta } from 'src/utilities/generateMeta'
import PageClient from './page.client'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const live = await payload.find({
    collection: 'live',
    draft: false,
    depth: 1,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  return live.docs
    .filter((doc) => Boolean(doc.slug) && doc.slug !== 'live')
    .map(({ slug }) => ({ slug }))
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function LiveDetailPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  const url = '/live/' + slug

  const post = await queryLiveBySlug({ slug })

  if (!post) {
    return <PayloadRedirects url={url} />
  }

  const { hero, layout } = post

  return (
    <div>
      <PageClient />
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <RenderHero
        hero={{
          ...hero,
          heading: hero?.heading ?? undefined,
          backgroundColor: hero?.backgroundColor ?? undefined,
        }}
        slug={slug}
      />

      {/* <RenderBlocks blocks={layout ?? []} /> */}

      {/* <div>{content && <PageBody content={content} />}</div> */}
    </div>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const post = await queryLiveBySlug({ slug })

  return generateMeta({ doc: post })
}

const queryLiveBySlug = cache(
  async ({ slug }: { slug: string }): Promise<RequiredDataFromCollectionSlug<'live'> | null> => {
    const { isEnabled: draft } = await draftMode()
    const payload = await getPayload({ config: configPromise })

    const result = await payload.find({
      collection: 'live',
      draft,
      depth: 2,
      limit: 1,
      overrideAccess: draft,
      pagination: false,
      where: {
        slug: {
          equals: slug,
        },
      },
    })

    return (result.docs?.[0] as RequiredDataFromCollectionSlug<'live'> | undefined) || null
  },
)