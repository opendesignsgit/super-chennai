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
  const visits = await payload.find({
    collection: 'visit',
    draft: false,
    depth: 2,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = visits.docs
    ?.filter((doc) => Boolean(doc.slug))
    .map(({ slug }) => {
      return { slug }
    })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function VisitPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  const url = '/visit/' + slug

  const page: RequiredDataFromCollectionSlug<'visit'> | null = await queryVisitBySlug({
    slug,
  })

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  const { hero, layout } = page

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

     <div>{(page as any).content && <PageBody content={(page as any).content} />}</div>
    </div>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise

  const page = await queryVisitBySlug({
    slug,
  })

  return generateMeta({ doc: page })
}

const queryVisitBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'visit',
    draft,
    depth: 2,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})