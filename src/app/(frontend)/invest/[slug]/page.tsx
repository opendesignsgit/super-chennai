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
  const invest = await payload.find({
    collection: 'invest',
    draft: false,
    depth: 1,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  return invest.docs
    .filter((doc) => Boolean(doc.slug) && doc.slug !== 'invest')
    .map(({ slug }) => ({ slug }))
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function InvestDetailPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  const url = '/invest/' + slug

  const post = await queryInvestBySlug({ slug })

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

      <RenderBlocks blocks={layout ?? []} />
    </div>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const post = await queryInvestBySlug({ slug })

  return generateMeta({ doc: post })
}

const queryInvestBySlug = cache(
  async ({ slug }: { slug: string }): Promise<RequiredDataFromCollectionSlug<'invest'> | null> => {
    const { isEnabled: draft } = await draftMode()
    const payload = await getPayload({ config: configPromise })

    const result = await payload.find({
      collection: 'invest',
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

    return (result.docs?.[0] as RequiredDataFromCollectionSlug<'invest'> | undefined) || null
  },
)