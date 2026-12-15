import React from 'react'
import { ArrowRight } from 'lucide-react'
import type { Media } from '@/payload-types'

export interface ChezquizzBlockProps {
  heading?: string
  paragraphs?: {
    id?: string
    text: string
  }[]
  buttonLabel?: string
  buttonLink?: string
  openInNewTab?: boolean
  centralSketch?: Media | number | null
  templeSketch?: Media | number | null
  lighthouseSketch?: Media | number | null
}

const getMediaUrl = (media: Media | number | null | undefined, fallback: string): string => {
  if (media && typeof media === 'object' && 'url' in media && media.url) {
    return media.url
  }
  return fallback
}

export const ChezquizzComponent: React.FC<ChezquizzBlockProps> = ({
  heading = 'Chenz Quiz',
  paragraphs = [],
  buttonLabel = 'Let’s Go',
  buttonLink = 'https://chenzquiz.superchennai.com/',
  openInNewTab = false,
  centralSketch,
  templeSketch,
  lighthouseSketch,
}) => {
  const centralSrc = getMediaUrl(centralSketch, '/images/sketch-central.png')
  const templeSrc = getMediaUrl(templeSketch, '/images/sketch-temple.png')
  const lighthouseSrc = getMediaUrl(lighthouseSketch, '/images/sketch-lighthouse.png')

  return (
    <section className="relative w-full overflow-hidden chennaiquizzbgsection chennaiquizwidth poppinsfamilyyy ">
      <div className="container max-w-7xl mx-auto flex">
        <div className="absolute inset-0 pointer-events-none hidden lg:block" aria-hidden="true">
          {/* Central Landmark Sketch */}
          <div className="absolute top-[15%] left-[45%] opacity-35 flex flex-col items-center">
            <img src={centralSrc} alt="" className="h-16 object-contain filter grayscale" />
          </div>

          {/* Anna Nagar Temple Sketch */}
          <div className="absolute bottom-[15%] left-[50%] opacity-35 flex flex-col items-center">
            <img src={templeSrc} alt="" className="h-20 object-contain filter grayscale" />
          </div>

          {/* Marina Beach Lighthouse Sketch */}
          <div className="absolute top-[28%] right-[5%] opacity-35 flex flex-col items-center">
            <img src={lighthouseSrc} alt="" className="h-16 object-contain filter grayscale" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          {/* LEFT PANEL: HEADING & DETAILS */}
          <div className="lg:col-span-7 flex flex-col justify-center margginchennaiquizzzzz">
            {/* Section Title */}
            <div className="relative inline-block mb-8">
              <h2 className="chennaiInvestmentsHeading !text-[#04185F] flex items-start gap-1">
                {heading}
              </h2>
              {/* Custom Thick Magenta Underline */}
              <div className="w-20 h-1.5 bg-pink-500 rounded-full mt-2 pinkdashhhhs"></div>
            </div>

            {/* Description Block */}
            <div className="space-y-6 text-[#1E293B] text-base sm:text-lg font-medium leading-relaxed max-w-2xl">
              {paragraphs?.map((item, idx) => <p key={item.id || idx}>{item.text}</p>)}
            </div>

            {/* Let's Go Button */}
            {buttonLink && (
              <div className="mt-8 cursor-pointer">
                <a
                  href={buttonLink}
                  target={openInNewTab ? '_blank' : undefined}
                  rel={openInNewTab ? 'noopener noreferrer' : undefined}
                >
                  <button
                    type="button"
                    className="letsgobuttonnnn cursor-pointer inline-flex items-center gap-4 pl-7 pr-3 py-2 bg-[#0A1A5C] hover:bg-indigo-950 text-white rounded-full text-sm sm:text-base group shadow-md hover:shadow-xl hover:shadow-indigo-900/10 transition-all duration-300"
                  >
                    <p>{buttonLabel}</p>
                    <span className="cursor-pointer w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#0A1A5C] group-hover:translate-x-1.5 transition-transform duration-300">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ChezquizzComponent
