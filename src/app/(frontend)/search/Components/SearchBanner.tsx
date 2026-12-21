/* eslint-disable @next/next/no-img-element */
import GlobalSearch from '@/blocks/HomePage/GlobalSearch/Component'
import { Suspense } from 'react'
import SearchBannerImg from '../../../../assets/images/searchBanner.jpeg'
import { getBannerFontSize } from '../search.scorer'

type Props = {
  query: string
}

export default function SearchBanner({ query }: Props) {
  const headingText = `Search Results for "${query}"`
  const bannerFontSize = getBannerFontSize(headingText)

  return (
    <Suspense fallback={null}>
      <div className="accaodomationBannerSection">
        <div>
          <img src={SearchBannerImg.src} alt="" />
        </div>

        <div className="accodoamationBannerContainer absolute inset-0 flex items-center justify-center z-10 px-4">
          <div className="accodoamationBannerText w-full max-w-4xl text-center">
            <h3
              className="text-white mx-auto line-clamp-2 [overflow-wrap:anywhere] transition-all duration-200"
              style={{
                fontSize: bannerFontSize,
                lineHeight: 1.15,
                visibility: 'visible',
              }}
              title={headingText}
            >
              {headingText}
            </h3>
          </div>

          <div className="notHomePageSearch">
            <GlobalSearch placeholderText="Explore Chennai" buttonText="Search" />
          </div>
        </div>
      </div>
    </Suspense>
  )
}