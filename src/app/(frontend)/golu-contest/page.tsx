/* eslint-disable @next/next/no-img-element */
import React from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import LexicalRenderer from '@/components/lexical/LexicalRenderer'

export default async function GoluLandingPage() {
  const payload = await getPayload({ config })

  const landingData = await payload.findGlobal({
    slug: 'goluLandingPage',
    depth: 2,
  })

  if (!landingData) {
    return notFound()
  }

  // Safe helper to extract image URLs for desktop and mobile banners
  const getImageUrl = (imageField: any) => {
    if (!imageField) return ''
    return typeof imageField === 'object' ? imageField?.url || '' : ''
  }

  const desktopUrl = getImageUrl(landingData?.desktopImage)
  const mobileUrl = getImageUrl(landingData?.mobileImage)

  return (
    <div className="min-h-screen bg-stone-50 pb-20 golupaggggeee">
      {/* =========================================================
         BANNER SECTION (Responsive Desktop & Mobile Images)
      ========================================================= */}
      {(desktopUrl || mobileUrl) && (
        <div className="accaodomationBannerSection golummainpagee relative overflow-hidden cursor-pointer">
          {desktopUrl && (
            <img
              src={desktopUrl}
              alt={landingData?.title || 'Golu Contest Landing'}
              className={`w-full h-full object-cover ${mobileUrl ? 'hidden sm:block' : 'block'}`}
            />
          )}

          {mobileUrl && (
            <img
              src={mobileUrl}
              alt={landingData?.title || 'Golu Contest Landing'}
              className="w-full h-full object-cover block sm:hidden"
            />
          )}

          {/* Optional Overlay Title */}
          {/* <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-wide drop-shadow-md">
              {landingData?.title}
            </h1>
          </div> */}
        </div>
      )}

      {/* =========================================================
         LEXICAL CONTENT RENDERER WITH BLOCKS
      ========================================================= */}
      <div className="" id="poppinsfamilyybody">
        <LexicalRenderer content={landingData?.content} contest={landingData} />
      </div>
    </div>
  )
}
