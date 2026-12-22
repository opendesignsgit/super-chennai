/* eslint-disable @next/next/no-img-element */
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
      <div className="accaodomationBannerSection relative h-[300px] w-full overflow-hidden sm:h-[300px] md:h-[300px]">
        <div className="h-full w-full">
          <img
            src={SearchBannerImg.src}
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="accodoamationBannerContainer absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 px-4">
          <div className="accodoamationBannerText w-full max-w-4xl text-center">
            <h3
              className="mx-auto line-clamp-2 text-white [overflow-wrap:anywhere] transition-all duration-200"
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

          {/* <div className="notHomePageSearch w-full max-w-2xl">
            <GlobalSearch placeholderText="Explore Chennai" buttonText="Search" />
          </div> */}
        </div>
      </div>
    </Suspense>
  )
}
