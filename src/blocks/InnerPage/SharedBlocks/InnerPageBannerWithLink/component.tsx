// 'use client'

// import React from 'react'
// import Link from 'next/link'

// type PayloadMedia = {
//   id: string | number
//   url?: string | null
//   alt?: string | null
// }

// type AltBreadcrumbItem = {
//   id?: string | null
//   label: string
//   url: string
//   smallText?: string | null
// }

// type InnerPageHeroAltProps = {
//   bannerImage?: PayloadMedia | string | number | null
//   mobileBannerImage?: PayloadMedia | string | number | null
//   bannerLink?: string | null
//   openInNewTab?: boolean | null
//   title?: string | null
//   smallTitleText?: string | null
//   breadcrumbs?: AltBreadcrumbItem[] | null
//   enableSearch?: boolean | null
//   SearchComponent?: React.ComponentType
// }

// const resolveMediaUrl = (media: InnerPageHeroAltProps['bannerImage']): string => {
//   if (!media) return ''
//   if (typeof media === 'string') return media
//   if (typeof media === 'object' && media.url) return media.url
//   return ''
// }

// const resolveMediaAlt = (media: InnerPageHeroAltProps['bannerImage'], fallback: string): string => {
//   if (media && typeof media === 'object' && media.alt) return media.alt
//   return fallback
// }

// export default function InnerPageHeroBannerAltComponent({
//   bannerImage,
//   mobileBannerImage,
//   bannerLink,
//   openInNewTab = false,
//   title = '',
//   smallTitleText = '',
//   breadcrumbs = [],
//   enableSearch = true,
//   SearchComponent,
// }: InnerPageHeroAltProps) {
//   const desktopImageUrl = resolveMediaUrl(bannerImage)
//   const desktopImageAlt = resolveMediaAlt(bannerImage, 'Desktop Page Banner')

//   const mobileImageUrl = resolveMediaUrl(mobileBannerImage) || desktopImageUrl
//   const mobileImageAlt = mobileBannerImage
//     ? resolveMediaAlt(mobileBannerImage, 'Mobile Page Banner')
//     : desktopImageAlt

//   const renderBannerImages = () => (
//     <>
//       {desktopImageUrl && (
//         <img
//           src={desktopImageUrl}
//           alt={desktopImageAlt}
//           className="eventsCalenderIamge hidden sm:block w-full cursor-pointer"
//         />
//       )}

//       {mobileImageUrl && (
//         <img
//           src={mobileImageUrl}
//           alt={mobileImageAlt}
//           className="block sm:hidden w-full cursor-pointer"
//         />
//       )}
//     </>
//   )

//   return (
//     <section className="accaodomationBannerSection innerPageHeroBannerAltSection">
//       <div>
//         {bannerLink ? (
//           <Link
//             href={bannerLink}
//             target={openInNewTab ? '_blank' : '_self'}
//             rel={openInNewTab ? 'noopener noreferrer' : undefined}
//           >
//             {renderBannerImages()}
//           </Link>
//         ) : (
//           renderBannerImages()
//         )}
//       </div>

//       <div className="accodoamationBannerContainer">
//         <div className="accodoamationBannerText">
//           {title && (
//             <h3>
//               {title}
//               {smallTitleText && <small>{smallTitleText}</small>}
//             </h3>
//           )}

//           {breadcrumbs && breadcrumbs.length > 0 && (
//             <div className="breadCrum">
//               {breadcrumbs.map((item, index) => (
//                 <React.Fragment key={item.id || `alt-crumb-${index}`}>
//                   <Link href={item.url}>
//                     {item.label}
//                     {item.smallText && <small>{item.smallText}</small>}
//                   </Link>
//                   {index < breadcrumbs.length - 1 && ' - '}
//                 </React.Fragment>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {enableSearch && (
//         <div className="notHomePageSearch">
//           {SearchComponent ? (
//             <SearchComponent />
//           ) : (
//             <div className="relative max-w-xl mx-auto">
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
//               />
//             </div>
//           )}
//         </div>
//       )}
//     </section>
//   )
// }

// 'use client'

// import React, { useRef } from 'react'
// import Link from 'next/link'

// type PayloadMedia = {
//   id: string | number
//   url?: string | null
//   alt?: string | null
// }

// type AltBreadcrumbItem = {
//   id?: string | null
//   label: string
//   url: string
//   smallText?: string | null
// }

// type InnerPageHeroAltProps = {
//   bannerImage?: PayloadMedia | string | number | null
//   mobileBannerImage?: PayloadMedia | string | number | null
//   bannerLink?: string | null
//   scrollToSection?: string | number | null
//   openInNewTab?: boolean | null
//   title?: string | null
//   smallTitleText?: string | null
//   breadcrumbs?: AltBreadcrumbItem[] | null
//   enableSearch?: boolean | null
//   SearchComponent?: React.ComponentType
// }

// const resolveMediaUrl = (media: InnerPageHeroAltProps['bannerImage']): string => {
//   if (!media) return ''
//   if (typeof media === 'string') return media
//   if (typeof media === 'object' && media.url) return media.url
//   return ''
// }

// const resolveMediaAlt = (media: InnerPageHeroAltProps['bannerImage'], fallback: string): string => {
//   if (media && typeof media === 'object' && media.alt) return media.alt
//   return fallback
// }

// export default function InnerPageHeroBannerAltComponent({
//   bannerImage,
//   mobileBannerImage,
//   bannerLink,
//   scrollToSection,
//   openInNewTab = false,
//   title = '',
//   smallTitleText = '',
//   breadcrumbs = [],
//   enableSearch = true,
//   SearchComponent,
// }: InnerPageHeroAltProps) {
//   const sectionRef = useRef<HTMLElement | null>(null)

//   const desktopImageUrl = resolveMediaUrl(bannerImage)
//   const desktopImageAlt = resolveMediaAlt(bannerImage, 'Desktop Page Banner')

//   const mobileImageUrl = resolveMediaUrl(mobileBannerImage) || desktopImageUrl
//   const mobileImageAlt = mobileBannerImage
//     ? resolveMediaAlt(mobileBannerImage, 'Mobile Page Banner')
//     : desktopImageAlt

//   const targetSectionNum = scrollToSection ? Number(scrollToSection) : 0

//   const handleBannerClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
//     if (!targetSectionNum || targetSectionNum < 1) return
//     e.preventDefault()

//     const host = sectionRef.current?.parentElement || document.body
//     const candidates = Array.from(
//       host.querySelectorAll<HTMLElement>(':scope > section, :scope > div, :scope > article'),
//     ).filter((el) => el !== sectionRef.current && el.offsetHeight > 0)

//     // Fallback: if RenderBlocks wraps each block in a div inside a container
//     const sections =
//       candidates.length >= targetSectionNum
//         ? candidates
//         : Array.from(document.querySelectorAll<HTMLElement>('main section, [data-block]'))

//     const targetEl = sections[targetSectionNum - 1]
//     if (targetEl) {
//       targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
//     }
//   }

//   const renderBannerImages = () => (
//     <>
//       {desktopImageUrl && (
//         <img
//           src={desktopImageUrl}
//           alt={desktopImageAlt}
//           className="eventsCalenderIamge hidden sm:block w-full cursor-pointer"
//         />
//       )}

//       {mobileImageUrl && (
//         <img
//           src={mobileImageUrl}
//           alt={mobileImageAlt}
//           className="block sm:hidden w-full cursor-pointer"
//         />
//       )}
//     </>
//   )

//   return (
//     <section ref={sectionRef} className="accaodomationBannerSection innerPageHeroBannerAltSection">
//       <div>
//         {targetSectionNum ? (
//           <a href={`#section-${targetSectionNum}`} onClick={handleBannerClick}>
//             {renderBannerImages()}
//           </a>
//         ) : bannerLink ? (
//           <Link
//             href={bannerLink}
//             target={openInNewTab ? '_blank' : '_self'}
//             rel={openInNewTab ? 'noopener noreferrer' : undefined}
//           >
//             {renderBannerImages()}
//           </Link>
//         ) : (
//           renderBannerImages()
//         )}
//       </div>

//       <div className="accodoamationBannerContainer">
//         <div className="accodoamationBannerText">
//           {title && (
//             <h3>
//               {title}
//               {smallTitleText && <small>{smallTitleText}</small>}
//             </h3>
//           )}

//           {breadcrumbs && breadcrumbs.length > 0 && (
//             <div className="breadCrum">
//               {breadcrumbs.map((item, index) => (
//                 <React.Fragment key={item.id || `alt-crumb-${index}`}>
//                   <Link href={item.url}>
//                     {item.label}
//                     {item.smallText && <small>{item.smallText}</small>}
//                   </Link>
//                   {index < breadcrumbs.length - 1 && ' - '}
//                 </React.Fragment>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {enableSearch && (
//         <div className="notHomePageSearch">
//           {SearchComponent ? (
//             <SearchComponent />
//           ) : (
//             <div className="relative max-w-xl mx-auto">
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
//               />
//             </div>
//           )}
//         </div>
//       )}
//     </section>
//   )
// }

'use client'

import React, { useRef } from 'react'
import Link from 'next/link'

type PayloadMedia = {
  id: string | number
  url?: string | null
  alt?: string | null
}

type AltBreadcrumbItem = {
  id?: string | null
  label: string
  url: string
  smallText?: string | null
}

type InnerPageHeroAltProps = {
  bannerImage?: PayloadMedia | string | number | null
  mobileBannerImage?: PayloadMedia | string | number | null
  bannerLink?: string | null
  scrollToSection?: string | number | null
  openInNewTab?: boolean | null
  title?: string | null
  smallTitleText?: string | null
  breadcrumbs?: AltBreadcrumbItem[] | null
  enableSearch?: boolean | null
  SearchComponent?: React.ComponentType
}

const resolveMediaUrl = (media: InnerPageHeroAltProps['bannerImage']): string => {
  if (!media) return ''
  if (typeof media === 'string') return media
  if (typeof media === 'object' && media.url) return media.url
  return ''
}

const resolveMediaAlt = (media: InnerPageHeroAltProps['bannerImage'], fallback: string): string => {
  if (media && typeof media === 'object' && media.alt) return media.alt
  return fallback
}

const getPageSections = (currentSection: HTMLElement | null): HTMLElement[] => {
  const root = document.querySelector('main') || document.body

  // Collect all direct block wrappers inside main/layout, excluding nested children
  const rawNodes = Array.from(
    root.querySelectorAll<HTMLElement>(
      'section, article, [data-block], [class*="Section"], [class*="section"]',
    ),
  )

  const uniqueTopLevel = rawNodes.filter((el) => {
    if (el === currentSection) return false
    const rect = el.getBoundingClientRect()
    if (rect.height < 40) return false
    // Skip if an ancestor is already in the candidate list (avoids inner divs)
    return !rawNodes.some((other) => other !== el && other.contains(el) && root.contains(other))
  })

  return uniqueTopLevel
}

export default function InnerPageHeroBannerAltComponent({
  bannerImage,
  mobileBannerImage,
  bannerLink,
  scrollToSection,
  openInNewTab = false,
  title = '',
  smallTitleText = '',
  breadcrumbs = [],
  enableSearch = true,
  SearchComponent,
}: InnerPageHeroAltProps) {
  const sectionRef = useRef<HTMLElement | null>(null)

  const desktopImageUrl = resolveMediaUrl(bannerImage)
  const desktopImageAlt = resolveMediaAlt(bannerImage, 'Desktop Page Banner')

  const mobileImageUrl = resolveMediaUrl(mobileBannerImage) || desktopImageUrl
  const mobileImageAlt = mobileBannerImage
    ? resolveMediaAlt(mobileBannerImage, 'Mobile Page Banner')
    : desktopImageAlt

  const targetSectionNum = scrollToSection ? Number(scrollToSection) : 0

  const handleBannerClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!targetSectionNum || targetSectionNum < 1) return
    e.preventDefault()

    const sections = getPageSections(sectionRef.current)
    const targetEl = sections[targetSectionNum - 1]

    if (!targetEl) {
      console.warn(
        `[InnerPageHeroBannerAlt] Section ${targetSectionNum} not found. Found ${sections.length} sections.`,
      )
      return
    }

    const headerOffset = 96
    const y = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset

    window.scrollTo({
      top: Math.max(0, y),
      behavior: 'smooth',
    })
  }

  const renderBannerImages = () => (
    <>
      {desktopImageUrl && (
        <img
          src={desktopImageUrl}
          alt={desktopImageAlt}
          className="eventsCalenderIamge hidden sm:block w-full cursor-pointer"
        />
      )}

      {mobileImageUrl && (
        <img
          src={mobileImageUrl}
          alt={mobileImageAlt}
          className="block sm:hidden w-full cursor-pointer"
        />
      )}
    </>
  )

  return (
    <section ref={sectionRef} className="accaodomationBannerSection innerPageHeroBannerAltSection">
      <div>
        {targetSectionNum ? (
          <a href={`#section-${targetSectionNum}`} onClick={handleBannerClick}>
            {renderBannerImages()}
          </a>
        ) : bannerLink ? (
          <Link
            href={bannerLink}
            target={openInNewTab ? '_blank' : '_self'}
            rel={openInNewTab ? 'noopener noreferrer' : undefined}
          >
            {renderBannerImages()}
          </Link>
        ) : (
          renderBannerImages()
        )}
      </div>

      <div className="accodoamationBannerContainer">
        <div className="accodoamationBannerText">
          {title && (
            <h3>
              {title}
              {smallTitleText && <small>{smallTitleText}</small>}
            </h3>
          )}

          {breadcrumbs && breadcrumbs.length > 0 && (
            <div className="breadCrum">
              {breadcrumbs.map((item, index) => (
                <React.Fragment key={item.id || `alt-crumb-${index}`}>
                  <Link href={item.url}>
                    {item.label}
                    {item.smallText && <small>{item.smallText}</small>}
                  </Link>
                  {index < breadcrumbs.length - 1 && ' - '}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </div>

      {enableSearch && (
        <div className="notHomePageSearch">
          {SearchComponent ? (
            <SearchComponent />
          ) : (
            <div className="relative max-w-xl mx-auto">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
              />
            </div>
          )}
        </div>
      )}
    </section>
  )
}
