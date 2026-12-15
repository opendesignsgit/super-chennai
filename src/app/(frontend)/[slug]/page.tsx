// import PageBody from '@/components/Page/PageBody'
// import type { Metadata } from 'next'
// import { draftMode } from 'next/headers'
// import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'
// import { cache } from 'react'
// import { RenderBlocks } from 'src/blocks/RenderBlocks'
// import { LivePreviewListener } from 'src/components/LivePreviewListener'
// import { PayloadRedirects } from 'src/components/PayloadRedirects'
// import { RenderHero } from 'src/heros/RenderHero'
// import configPromise from 'src/payload.config'
// import { generateMeta } from 'src/utilities/generateMeta'
// import PageClient from './page.client'

// export async function generateStaticParams() {
//   const payload = await getPayload({ config: configPromise })
//   const pages = await payload.find({
//     collection: 'pages',
//     draft: false,
//     depth: 2,
//     limit: 1000,
//     overrideAccess: false,
//     pagination: false,
//     select: {
//       slug: true,
//     },
//   })

//   const params = pages.docs
//     ?.filter((doc) => {
//       return doc.slug !== 'home'
//     })
//     .map(({ slug }) => {
//       return { slug }
//     })

//   return params
// }

// type Args = {
//   params: Promise<{
//     slug?: string
//   }>
// }

// export default async function Page({ params: paramsPromise }: Args) {
//   const { isEnabled: draft } = await draftMode()
//   const { slug = 'home' } = await paramsPromise
//   const url = '/' + slug

//   let page: RequiredDataFromCollectionSlug<'pages'> | null

//   // eslint-disable-next-line prefer-const
//   page = await queryPageBySlug({
//     slug,
//   })

//   if (!page && slug === 'home') {
//   }

//   if (!page) {
//     return <PayloadRedirects url={url} />
//   }

//   const { hero, layout } = page

//   return (
//     <div>
//       <PageClient />
//       <PayloadRedirects disableNotFound url={url} />

//       {draft && <LivePreviewListener />}

//       <RenderHero
//         hero={{
//           ...hero,
//           heading: hero?.heading ?? undefined,
//           backgroundColor: hero?.backgroundColor ?? undefined,
//         }}
//         slug={''}
//       />
//       <RenderBlocks blocks={layout ?? []} />

//       <div>{page.content && <PageBody content={page.content} />}</div>
//     </div>
//   )
// }

// export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
//   const { slug = 'home' } = await paramsPromise
//   const page = await queryPageBySlug({
//     slug,
//   })

//   return generateMeta({ doc: page })
// }

// const queryPageBySlug = cache(async ({ slug }: { slug: string }) => {
//   const { isEnabled: draft } = await draftMode()

//   const payload = await getPayload({ config: configPromise })

//   const result = await payload.find({
//     collection: 'pages',
//     draft,
//     depth: 2,
//     limit: 1,
//     pagination: false,
//     overrideAccess: draft,
//     where: {
//       slug: {
//         equals: slug,
//       },
//     },
//   })

//   return result.docs?.[0] || null
// })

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

const SECTION_PREFIXES = new Set(['live', 'visit'])

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const pages = await payload.find({
    collection: 'pages',
    draft: false,
    depth: 2,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = pages.docs
    ?.filter((doc) => {
      return doc.slug && doc.slug !== 'home'
    })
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

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = 'home' } = await paramsPromise
  const url = '/' + slug

  let page: RequiredDataFromCollectionSlug<'pages'> | null = null

  if (!SECTION_PREFIXES.has(slug)) {
    page = await queryPageBySlug({
      slug,
    })
  }

  if (!page && slug === 'home') {
    // Keep existing behavior if 'home' doc is missing
  }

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
        slug={''}
      />
      <RenderBlocks blocks={layout ?? []} />

      <div>{page.content && <PageBody content={page.content} />}</div>
    </div>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = 'home' } = await paramsPromise

  if (SECTION_PREFIXES.has(slug)) {
    return generateMeta({ doc: null })
  }

  const page = await queryPageBySlug({
    slug,
  })

  return generateMeta({ doc: page })
}

const queryPageBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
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
