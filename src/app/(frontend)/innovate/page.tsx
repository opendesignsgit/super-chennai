/* eslint-disable @next/next/no-img-element */
import PageBody from '@/components/Page/PageBody'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import { cache } from 'react'
import { RenderBlocks } from 'src/blocks/RenderBlocks'
import { LivePreviewListener } from 'src/components/LivePreviewListener'
import { PageRange } from 'src/components/PageRange'
import { Pagination } from 'src/components/Pagination'
import { PayloadRedirects } from 'src/components/PayloadRedirects'
import configPromise from 'src/payload.config'
import { generateMeta } from 'src/utilities/generateMeta'
import AccodomationBanner from '../../../assets/images/AccodomationBannerr.jpg'
import PageClient from './page.client'

export const revalidate = 600

type Args = {
  searchParams?: Promise<{
    page?: string
  }>
}

const queryInnovateHubPage = cache(async () => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'innovate',
    draft,
    depth: 2,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: 'innovate',
      },
    },
  })

  return result.docs?.[0] || null
})

export default async function InnovatePage({ searchParams }: Args) {
  const { isEnabled: draft } = await draftMode()
  const resolvedSearchParams = searchParams ? await searchParams : {}
  const currentPage = Math.max(1, Number(resolvedSearchParams.page) || 1)

  const payload = await getPayload({ config: configPromise })

  const [hubPage, innovateList] = await Promise.all([
    queryInnovateHubPage(),
    payload.find({
      collection: 'innovate',
      draft,
      depth: 1,
      limit: 12,
      page: currentPage,
      overrideAccess: draft,
      sort: 'title',
      where: {
        slug: {
          not_equals: 'innovate',
        },
      },
      select: {
        title: true,
        slug: true,
        meta: true,
        publishedAt: true,
      },
    }),
  ])

  const layout = (hubPage as { layout?: unknown[] } | null)?.layout
  const content = (hubPage as { content?: unknown } | null)?.content

  return (
    <div className="min-h-screen bg-[#faf8fb] ">
      <PageClient />
      <PayloadRedirects disableNotFound url="/innovate" />

      {draft && <LivePreviewListener />}

      {hubPage ? (
        <>
          <RenderBlocks blocks={(layout ?? []) as never[]} />
          {content ? (
            <div className="container mx-auto px-4 py-10">
              <PageBody content={content as never} />
            </div>
          ) : null}
        </>
      ) : (
        <section className="accaodomationBannerSection relative">
          <div className="relative w-full h-[500px]">
            <Image
              src={AccodomationBanner}
              alt="Innovate in Chennai"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="accodoamationBannerContainer absolute inset-0 flex items-center">
            <div className="accodoamationBannerText container mx-auto">
              <h3>INNOVATE</h3>

              <div className="breadCrum">
                <Link href="/">Home</Link> - <Link href="/innovate">INNOVATE</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="container mx-auto px-4 pt-14 md:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#a34493]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#8b3c82]">
              <Sparkles className="h-3.5 w-3.5" />
              Directory
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              Explore Pages
            </h2>
          </div>

          <div className="text-sm font-medium text-slate-500">
            <PageRange
              collectionLabels={{
                plural: 'Pages',
                singular: 'Page',
              }}
              currentPage={innovateList.page}
              limit={12}
              totalDocs={innovateList.totalDocs}
            />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {innovateList.docs.map((doc) => {
            const metaImage =
              doc.meta?.image && typeof doc.meta.image === 'object' ? doc.meta.image : null
            const initials = (doc.title || 'SC')
              .split(/\s+/)
              .slice(0, 2)
              .map((word) => word[0]?.toUpperCase() || '')
              .join('')

            return (
              <Link
                key={doc.id}
                href={`/innovate/${doc.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-slate-200/70 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(43,20,51,0.08)] ring-1 ring-inset ring-white/60 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#a34493]/35 hover:shadow-[0_2px_6px_rgba(163,68,147,0.08),0_24px_48px_-16px_rgba(43,20,51,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a34493]/60"
              >
                {/* Subtle top gradient accent line on hover */}
                <div className="absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#2b1433] via-[#a34493] to-[#e49ad7] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />

                {/* Media / Fallback Cover */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1e0e24]">
                  {metaImage?.url ? (
                    <>
                      <img
                        src={metaImage.url}
                        alt={metaImage.alt || doc.title || ''}
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1a0b20]/65 via-[#1a0b20]/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
                    </>
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_20%_20%,#8b3c82_0%,#4b1c52_45%,#1d0d24_100%)]">
                      {/* Subtle dot-grid texture */}
                      <div
                        className="absolute inset-0 opacity-[0.18]"
                        style={{
                          backgroundImage:
                            'radial-gradient(rgba(255,255,255,0.55) 1px, transparent 1px)',
                          backgroundSize: '18px 18px',
                        }}
                      />
                      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#f0b4e5]/25 blur-3xl transition-transform duration-700 group-hover:scale-125" />
                      <div className="absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-[#a34493]/35 blur-3xl transition-transform duration-700 group-hover:scale-125" />
                      <span className="relative select-none text-4xl font-semibold tracking-[0.14em] text-white/95 drop-shadow-[0_4px_16px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:scale-105">
                        {initials}
                      </span>
                    </div>
                  )}

                  {/* Floating Innovate Pill */}
                  <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/95 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#f0b4e5]" />
                    Innovate Guide
                  </div>

                  {/* Corner Arrow Badge */}
                  <span className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#6e2c6b]">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[1.15rem] font-semibold leading-snug tracking-[-0.015em] text-slate-900 transition-colors duration-300 group-hover:text-[#7a2e72]">
                    {doc.title}
                  </h3>

                  <p
                    className={`mt-2.5 line-clamp-2 text-[0.9rem] leading-relaxed ${
                      doc.meta?.description ? 'text-slate-600' : 'text-slate-400'
                    }`}
                  >
                    {doc.meta?.description ||
                      'Explore curated insights, local highlights, and essential details across Chennai.'}
                  </p>

                  {/* Footer */}
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 mt-5">
                    <span className="truncate font-mono text-[11px] font-medium text-slate-400 transition-colors duration-300 group-hover:text-[#8b3c82]/80">
                      /innovate/{doc.slug}
                    </span>

                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#8b3c82] transition-transform duration-300 group-hover:translate-x-0.5">
                      Explore
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {innovateList.docs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-base font-medium text-slate-700">No pages found yet.</p>
            <p className="mt-1 text-sm text-slate-500">
              Publish pages in Payload CMS to see them appear here.
            </p>
          </div>
        ) : null}

        {innovateList.totalPages > 1 && innovateList.page ? (
          <div className="mt-14 flex justify-center border-t border-slate-200/80 pt-8">
            <Pagination page={innovateList.page} totalPages={innovateList.totalPages} />
          </div>
        ) : null}
      </section>
    </div>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  const hubPage = await queryInnovateHubPage()
  if (hubPage) {
    return generateMeta({ doc: hubPage })
  }

  return {
    title: 'Super Chennai Innovate Pages',
  }
}