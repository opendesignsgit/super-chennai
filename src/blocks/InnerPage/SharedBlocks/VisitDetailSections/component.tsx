'use client'

import React, { useEffect, useRef, useState } from 'react'

type PayloadMedia = {
  id: string | number
  url?: string | null
  alt?: string | null
}

type DetailSectionItem = {
  id?: string | null
  title: string
  image?: PayloadMedia | string | number | null
  rating?: number | null
  knowMoreLabel?: string | null
  link1?: string | null
  viewLocationLabel?: string | null
  link2?: string | null
}

type VisitDetailSectionsProps = {
  backgroundText?: string | null
  introHeading?: string | null
  introDescription?: string | null
  detailSections?: DetailSectionItem[] | null
}

const resolveMediaUrl = (media: DetailSectionItem['image']): string => {
  if (!media) return ''
  if (typeof media === 'string') return media
  if (typeof media === 'object' && media.url) return media.url
  return ''
}

const resolveMediaAlt = (media: DetailSectionItem['image'], fallback: string): string => {
  if (media && typeof media === 'object' && media.alt) return media.alt
  return fallback
}

export default function VisitDetailSectionsComponent({
  backgroundText = 'Visit  in Chennai  Visit  in Chennai',
  introHeading = 'Aromatic Burmese Curries',
  introDescription = 'Taste the distinctive spice combination of Burmese chicken or vegetable curries, which are often milder and different from Indian curries.',
  detailSections = [],
}: VisitDetailSectionsProps) {
  const bgTextRef = useRef<HTMLDivElement | null>(null)
  const lastScrollYRef = useRef(0)
  const [scrollDir, setScrollDir] = useState<'left' | 'right'>('left')

  useEffect(() => {
    lastScrollYRef.current = window.scrollY

    const handleScroll = () => {
      const currentY = window.scrollY
      if (currentY > lastScrollYRef.current) {
        setScrollDir('right')
      } else if (currentY < lastScrollYRef.current) {
        setScrollDir('left')
      }
      lastScrollYRef.current = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const items = Array.isArray(detailSections) ? detailSections : []

  return (
    <>
      <div className="visitIntroParaSection detailIntro">
        <div className="container max-w-7xl mx-auto px-4">
          <div
            className={`CostOflivingBackground ${
              scrollDir === 'right' ? 'scroll-rightCostofLiving' : 'scroll-leftCostofLiving'
            }`}
            ref={bgTextRef}
          >
            <p>{backgroundText}</p>
          </div>
          <div className="workIntro">
            {introHeading && <h3>{introHeading}</h3>}
            {introDescription && <p>{introDescription}</p>}
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-8 lg:pt-[0px] conatinerDetailsSection">
        {items.map((section, index) => {
          const rawRating = typeof section.rating === 'number' ? section.rating : 0
          const clampedRating = Math.min(5, Math.max(0, rawRating))
          const fullStars = Math.floor(clampedRating)
          const hasHalfStar = clampedRating % 1 >= 0.5
          const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

          const imageUrl = resolveMediaUrl(section.image)
          const imageAlt = resolveMediaAlt(section.image, section.title)

          return (
            <div
              key={section.id || `detail-section-${index}`}
              className="detailapiSec w-full bg-white shadow-md rounded-lg overflow-hidden mb-8"
            >
              <h2 className="text-2xl font-semibold text-gray-800 px-4 pt-4">{section.title}</h2>

              {imageUrl && (
                <img src={imageUrl} alt={imageAlt} className="w-full h-[700px] object-cover mt-4" />
              )}

              <div className="detailtextbox px-4 pb-4">
                <h3 className="text-xl font-medium  text-gray-700">{section.title}</h3>

                <div className="flex items-center space-x-1 mb-6 text-xl">
                  {Array.from({ length: fullStars }).map((_, i) => (
                    <span key={`full-${i}`} className="text-yellow-500">
                      ★
                    </span>
                  ))}
                  {hasHalfStar && <span className="text-yellow-500">⯪</span>}
                  {Array.from({ length: emptyStars }).map((_, i) => (
                    <span key={`empty-${i}`} className="text-gray-300">
                      ★
                    </span>
                  ))}
                  <span className="ml-2 text-sm text-gray-600">({clampedRating} out of 5)</span>
                </div>

                <ul>
                  <li className="flex space-x-6">
                    {section.link1 && (
                      <a
                        href={section.link1}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline font-medium"
                      >
                        {section.knowMoreLabel || 'Know More'}
                      </a>
                    )}
                    {section.link2 && (
                      <a
                        href={section.link2}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline font-medium"
                      >
                        {section.viewLocationLabel || 'View Location'}
                      </a>
                    )}
                  </li>
                </ul>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
