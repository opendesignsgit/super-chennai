// 'use client'

// import React from 'react'

// type PayloadMedia = {
//   id?: string | number
//   url?: string | null
//   alt?: string | null
// }

// type InvReasonItem = {
//   id?: string | null
//   title: string
//   image?: PayloadMedia | string | number | null
//   bulletsText?: string | null
// }

// type InvReasonSection = {
//   id?: string | null
//   headingOverride?: string | null
//   items?: InvReasonItem[] | null
// }

// type InvestChennaiReasonsAltProps = {
//   sectionHeading?: string | null
//   sections?: InvReasonSection[] | null
// }

// const resolveMediaUrl = (media: InvReasonItem['image']): string => {
//   if (typeof media === 'string') {
//     const trimmed = media.trim()
//     if (
//       trimmed.startsWith('/') ||
//       trimmed.startsWith('http://') ||
//       trimmed.startsWith('https://')
//     ) {
//       return trimmed
//     }
//     return ''
//   }
//   if (media && typeof media === 'object' && media.url) {
//     return media.url
//   }
//   return ''
// }

// const resolveMediaAlt = (media: InvReasonItem['image'], fallback: string): string => {
//   if (media && typeof media === 'object' && media.alt) return media.alt
//   return fallback
// }

// const parseBullets = (bulletsText?: string | null): string[] => {
//   if (!bulletsText) return []
//   return bulletsText
//     .split('\n')
//     .map((line) => line.trim())
//     .filter(Boolean)
// }

// export default function InvestChennaiReasonsAltComponent({
//   sectionHeading = 'Why Chennai? Key Investment Reasons',
//   sections = [],
// }: InvestChennaiReasonsAltProps) {
//   const list = Array.isArray(sections) ? sections : []
//   if (list.length === 0) return null

//   return (
//     <div className="container max-w-7xl mx-auto px-4 nightlife investchennaisec invAltReasonsRoot">
//       {list.map((section, index) => {
//         const items = Array.isArray(section.items) ? section.items : []
//         const heading =
//           section.headingOverride || sectionHeading || 'Why Chennai? Key Investment Reasons'

//         return (
//           <section
//             key={section.id || `inv-r3-sec-${index}`}
//             className={`imgcontent flex flex-wrap justify-center transition-colors duration-300 ${
//               index % 2 === 0 ? 'bg-white whitebgsec' : 'bg-[#f7f7f7] colorbgsec'
//             } ${index % 3 === 0 ? 'pattern-a' : index % 3 === 1 ? 'pattern-b' : 'pattern-c'}`}
//           >
//             <div className="space-y-6 bg-white p-4 rounded bottomListIcon w-full">
//               <h2 className="text-2xl font-semibold text-indigo-700 mb-6 text-center">{heading}</h2>

//               {items.map((item, rIdx) => {
//                 const imgUrl = resolveMediaUrl(item.image)
//                 const imgAlt = resolveMediaAlt(item.image, item.title)
//                 const bulletList = parseBullets(item.bulletsText)

//                 return (
//                   <div key={item.id || `inv-r3-item-${rIdx}`} className="clcboxItemss flex mb-4">
//                     {imgUrl && (
//                       <div className="clcboxIImg">
//                         <img src={imgUrl} alt={imgAlt} />
//                       </div>
//                     )}

//                     <div className="clcboxICont">
//                       <h3>{item.title}</h3>

//                       {bulletList.length > 0 && (
//                         <ul className="list-disc list-inside text-gray-600 space-y-1">
//                           {bulletList.map((pointText, bIdx) => (
//                             <li key={`inv-r3-bul-${bIdx}`}>{pointText}</li>
//                           ))}
//                         </ul>
//                       )}
//                     </div>
//                   </div>
//                 )
//               })}
//             </div>
//           </section>
//         )
//       })}
//     </div>
//   )
// }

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

type BulletSegment = {
  text: string
  bold: boolean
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

const parseBulletSegments = (line: string): BulletSegment[] => {
  const normalized = line.trim()
  if (!normalized) return []

  // 1) Parse <strong>...</strong>, <b>...</b>, or **...** tags into safe segments
  const tagRegex = /<(?:strong|b)(?:\s[^>]*)?>([\s\S]*?)<\/(?:strong|b)>|\*\*([\s\S]+?)\*\*/gi
  if (tagRegex.test(normalized)) {
    tagRegex.lastIndex = 0
    const segments: BulletSegment[] = []
    let lastIndex = 0
    let match: RegExpExecArray | null

    while ((match = tagRegex.exec(normalized)) !== null) {
      if (match.index > lastIndex) {
        const plain = normalized.slice(lastIndex, match.index)
        if (plain) segments.push({ text: plain, bold: false })
      }

      const boldContent = (match[1] ?? match[2] ?? '').trim()
      if (boldContent) {
        segments.push({ text: boldContent, bold: true })
      }

      lastIndex = tagRegex.lastIndex
    }

    if (lastIndex < normalized.length) {
      const tail = normalized.slice(lastIndex)
      if (tail) segments.push({ text: tail, bold: false })
    }

    return segments
  }

  // 2) Fallback: "Label: description" format (avoids URLs like https://)
  const colonIndex = normalized.indexOf(':')
  if (
    colonIndex > 0 &&
    colonIndex < 60 &&
    !normalized.slice(colonIndex, colonIndex + 3).startsWith('://')
  ) {
    const label = normalized.slice(0, colonIndex + 1).trim()
    const rest = normalized.slice(colonIndex + 1).trim()
    return [{ text: label, bold: true }, ...(rest ? [{ text: ` ${rest}`, bold: false }] : [])]
  }

  return [{ text: normalized, bold: false }]
}

const parseBullets = (bulletsText?: string | null): BulletSegment[][] => {
  if (!bulletsText) return []
  return bulletsText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map(parseBulletSegments)
    .filter((segs) => segs.length > 0)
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
                const bulletRows = parseBullets(item.bulletsText)

                return (
                  <div key={item.id || `inv-r3-item-${rIdx}`} className="clcboxItemss flex mb-4">
                    {imgUrl && (
                      <div className="clcboxIImg">
                        <img src={imgUrl} alt={imgAlt} />
                      </div>
                    )}

                    <div className="clcboxICont">
                      <h3>{item.title}</h3>

                      {bulletRows.length > 0 && (
                        <ul className="list-disc list-inside text-gray-600 space-y-1">
                          {bulletRows.map((segments, bIdx) => (
                            <li key={`inv-r3-bul-${bIdx}`}>
                              {segments.map((seg, sIdx) =>
                                seg.bold ? (
                                  <strong key={`seg-${sIdx}`} className="">
                                    {seg.text}
                                  </strong>
                                ) : (
                                  <React.Fragment key={`seg-${sIdx}`}>{seg.text}</React.Fragment>
                                ),
                              )}
                            </li>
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
