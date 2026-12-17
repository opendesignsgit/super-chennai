import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Post } from '../../../payload-types'

export const revalidatePost: CollectionAfterChangeHook<Post> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const path = `/trendingChennai/${doc.slug}`

      payload.logger.info(`Revalidating post at path: ${path}`)

      revalidatePath(path)
      revalidateTag('trendingChennai-sitemap')
    }

    // If the post was previously published, we need to revalidate the old path
    if (previousDoc._status === 'published' && doc._status !== 'published') {
      const oldPath = `/trendingChennai/${previousDoc.slug}`

      payload.logger.info(`Revalidating old post at path: ${oldPath}`)

      revalidatePath(oldPath)
      revalidateTag('trendingChennai-sitemap')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Post> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    const path = `/trendingChennai/${doc?.slug}`

    revalidatePath(path)
    revalidateTag('trendingChennai-sitemap')
  }

  return doc
}

// import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

// import { revalidatePath, revalidateTag } from 'next/cache'

// import type { Post } from '../../../payload-types'

// export const revalidatePost: CollectionAfterChangeHook<Post> = ({
//   doc,
//   previousDoc,
//   req: { payload, context },
// }) => {
//   if (!context.disableRevalidate) {
//     try {
//       if (doc._status === 'published') {
//         const path = `/trendingChennai/${doc.slug}`

//         payload.logger.info(`Revalidating post at path: ${path}`)

//         revalidatePath(path)
//         revalidateTag('trendingChennai-sitemap')
//       }

//       // If the post was previously published, we need to revalidate the old path
//       if (previousDoc?._status === 'published' && doc._status !== 'published') {
//         const oldPath = `/trendingChennai/${previousDoc.slug}`

//         payload.logger.info(`Revalidating old post at path: ${oldPath}`)

//         revalidatePath(oldPath)
//         revalidateTag('trendingChennai-sitemap')
//       }
//     } catch {
//       // Ignore revalidation errors when running outside Next.js server context (e.g., CLI seed scripts)
//     }
//   }
//   return doc
// }

// export const revalidateDelete: CollectionAfterDeleteHook<Post> = ({ doc, req: { context } }) => {
//   if (!context.disableRevalidate) {
//     try {
//       const path = `/trendingChennai/${doc?.slug}`

//       revalidatePath(path)
//       revalidateTag('trendingChennai-sitemap')
//     } catch {
//       // Ignore revalidation errors outside Next.js server context
//     }
//   }

//   return doc
// }
