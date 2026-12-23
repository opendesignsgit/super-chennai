'use client'

import React from 'react'

type PayloadMedia = {
  id?: string | number
  url?: string | null
  alt?: string | null
}

type InvReasonItem = {
  id?: string | null
  title: string
  image?: PayloadMedia | string | number | null
  bulletsText?: string | null
}

type InvReasonSection = {
  id?: string | null
  headingOverride?: string | null
  items?: InvReasonItem[] | null
}

type InvestChennaiReasonsAltProps = {
  sectionHeading?: string | null
  sections?: InvReasonSection[] | null
}

const resolveMediaUrl = (media: InvReasonItem['image']): string => {
  if (typeof media === 'string') {
    const trimmed = media.trim()
    if (
      trimmed.startsWith('/') ||
      trimmed.startsWith('http://') ||
      trimmed.startsWith('https://')
    ) {
      return trimmed
    }
    return ''
  }
  if (media && typeof media === 'object' && media.url) {
    return media.url
  }
  return ''
}

const resolveMediaAlt = (media: InvReasonItem['image'], fallback: string): string => {
  if (media && typeof media === 'object' && media.alt) return media.alt
  return fallback
}

const parseBullets = (bulletsText?: string | null): string[] => {
  if (!bulletsText) return []
  return bulletsText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

export default function InvestChennaiReasonsAltComponent({
  sectionHeading = 'Why Chennai? Key Investment Reasons',
  sections = [],
}: InvestChennaiReasonsAltProps) {
  const list = Array.isArray(sections) ? sections : []
  if (list.length === 0) return null

  return (
    <div className="container max-w-7xl mx-auto px-4 nightlife investchennaisec invAltReasonsRoot">
      {list.map((section, index) => {
        const items = Array.isArray(section.items) ? section.items : []
        const heading =
          section.headingOverride || sectionHeading || 'Why Chennai? Key Investment Reasons'

        return (
          <section
            key={section.id || `inv-r3-sec-${index}`}
            className={`imgcontent flex flex-wrap justify-center transition-colors duration-300 ${
              index % 2 === 0 ? 'bg-white whitebgsec' : 'bg-[#f7f7f7] colorbgsec'
            } ${index % 3 === 0 ? 'pattern-a' : index % 3 === 1 ? 'pattern-b' : 'pattern-c'}`}
          >
            <div className="space-y-6 bg-white p-4 rounded bottomListIcon w-full">
              <h2 className="text-2xl font-semibold text-indigo-700 mb-6 text-center">{heading}</h2>

              {items.map((item, rIdx) => {
                const imgUrl = resolveMediaUrl(item.image)
                const imgAlt = resolveMediaAlt(item.image, item.title)
                const bulletList = parseBullets(item.bulletsText)

                return (
                  <div key={item.id || `inv-r3-item-${rIdx}`} className="clcboxItemss flex mb-4">
                    {imgUrl && (
                      <div className="clcboxIImg">
                        <img src={imgUrl} alt={imgAlt} />
                      </div>
                    )}

                    <div className="clcboxICont">
                      <h3>{item.title}</h3>

                      {bulletList.length > 0 && (
                        <ul className="list-disc list-inside text-gray-600 space-y-1">
                          {bulletList.map((pointText, bIdx) => (
                            <li key={`inv-r3-bul-${bIdx}`}>{pointText}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
