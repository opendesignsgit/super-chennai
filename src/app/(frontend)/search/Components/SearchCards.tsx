/* eslint-disable @next/next/no-img-element */
'use client'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React from 'react'

export type CardPostData = {
  id?: string
  collection?: string
  slug?: string
  categories?: any[]
  meta?: any
  title?: string
  heroImage?: any
  FeaturedImage?: any
  content?: any
  layout?: any
  views?: number
  likes?: number
}

const COLLECTION_ROUTE_MAP: Record<string, string> = {
  posts: 'blog',
  events: 'chennai-events',
  pages: '',
}

const COLLECTION_LABEL_MAP: Record<string, string> = {
  posts: 'Blog',
  events: 'Events',
  pages: 'Page',
}

const formatCount = (num: number): string => {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, '')}K`
  return String(num)
}

export const Card: React.FC<{
  className?: string
  doc?: CardPostData
  relationTo?: string
  title?: string
}> = ({ className = '', doc, relationTo = 'blog', title: titleFromProps }) => {
  const { card } = useClickableCard({})
  const {
    collection,
    slug,
    meta,
    title,
    heroImage,
    FeaturedImage,
    content,
    views = 0,
    likes = 0,
  } = doc || {}

  const titleToUse = titleFromProps || title
  const rawCollection = collection || relationTo || ''
  const routeBase =
    rawCollection in COLLECTION_ROUTE_MAP ? COLLECTION_ROUTE_MAP[rawCollection] : rawCollection
  const badgeLabel = COLLECTION_LABEL_MAP[rawCollection] || rawCollection

  const getImageUrl = (imageSource: any): string | null => {
    if (!imageSource) return null
    if (typeof imageSource === 'string') {
      if (imageSource.startsWith('http')) return imageSource
      return `${process.env.NEXT_PUBLIC_SERVER_URL || ''}${imageSource}`
    }
    const targetUrl = imageSource?.url
    if (!targetUrl) return null
    if (targetUrl.startsWith('http')) return targetUrl
    return `${process.env.NEXT_PUBLIC_SERVER_URL || ''}${targetUrl}`
  }

const imageUrl =
  (doc as any)?.heroImage?.url ??
  (doc as any)?.FeaturedImage?.url ??
  (doc as any)?.meta?.image?.url ??
  null
  const extractExcerpt = (contentRoot: any): string => {
    if (!contentRoot?.children) return ''
    const firstParagraph = contentRoot.children.find((node: any) => node.type === 'paragraph')
    if (!firstParagraph?.children) return ''
    return firstParagraph.children
      .map((child: any) => child.text || '')
      .join(' ')
      .trim()
  }

  const rawExcerpt = extractExcerpt(content?.root) || meta?.description || ''
  const sanitizedExcerpt =
    rawExcerpt.length > 90 ? `${rawExcerpt.substring(0, 90).trim()}…` : rawExcerpt

  const cleanSlug = (slug || '').replace(/^\/+/, '')
  const href = routeBase ? `/${routeBase}/${cleanSlug}` : `/${cleanSlug}`

  return (
    <article
      ref={card.ref as React.RefObject<HTMLElement>}
      className={`group relative mb-10 flex w-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white/95 shadow-[0_4px_20px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#a34493]/45 hover:shadow-[0_14px_32px_rgba(163,68,147,0.14)] ${className}`}
    >
     
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#140b24] via-[#2d1347] to-[#a34493]/50">
        <Link href={href} className="block h-full w-full" aria-label={titleToUse || 'Read result'}>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={titleToUse || 'Chennai search result'}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center gap-2 text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e879d4]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                Chennai
              </span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
        </Link>

        {/* Collection Tag */}
        {badgeLabel && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-md border border-white/20 bg-slate-950/60 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
            {badgeLabel}
          </span>
        )}

        {/* Views & Likes */}
        <div className="pointer-events-none absolute bottom-2 right-2.5 flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/65 px-2.5 py-0.5 text-[10px] font-medium text-white/95 backdrop-blur-md">
          <span className="flex items-center gap-1 tabular-nums">
            <svg className="h-3 w-3 text-fuchsia-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M2.25 12s3.75-6.75 9.75-6.75S21.75 12 21.75 12 18 18.75 12 18.75 2.25 12 2.25 12Z" />
              <circle cx="12" cy="12" r="2.75" />
            </svg>
            {formatCount(views)}
          </span>
          <span className="h-2.5 w-px bg-white/20" />
          <span className="flex items-center gap-1 tabular-nums">
            <svg className="h-3 w-3 text-rose-300" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            {formatCount(likes)}
          </span>
        </div>
      </div>

     
      <div className="flex flex-1 flex-col justify-between p-3.5">
        <div>
          {titleToUse && (
            <h3 className="line-clamp-1 text-[15px] font-semibold leading-snug tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-[#a34493]">
              <Link href={href}>{titleToUse}</Link>
            </h3>
          )}

          {sanitizedExcerpt && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
              {sanitizedExcerpt}
            </p>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
          <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400">
            Result
          </span>
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#a34493] transition-colors hover:text-slate-900"
          >
            <span>Open</span>
            <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </div>
    </article>
  )
}