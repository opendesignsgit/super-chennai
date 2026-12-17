import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

export const revalidatePost: CollectionAfterChangeHook = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const path = `/trending-chennai/${doc.slug}`

      payload.logger.info(`Revalidating trendingChennai at path: ${path}`)

      revalidatePath(path)
      revalidatePath('/trending-chennai') // Listing page-um update agum
      revalidatePath('/') // Home page slider-la image update agum
      revalidateTag('trending-chennai-sitemap')
    }

    // If previously published and now unpublished / slug changed
    if (
      previousDoc?._status === 'published' &&
      (doc._status !== 'published' || previousDoc.slug !== doc.slug)
    ) {
      const oldPath = `/trending-chennai/${previousDoc.slug}`

      payload.logger.info(`Revalidating old trendingChennai at path: ${oldPath}`)

      revalidatePath(oldPath)
      revalidatePath('/trending-chennai')
      revalidatePath('/')
      revalidateTag('trending-chennai-sitemap')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    const path = `/trending-chennai/${doc?.slug}`

    revalidatePath(path)
    revalidatePath('/trending-chennai')
    revalidatePath('/')
    revalidateTag('trending-chennai-sitemap')
  }

  return doc
}
