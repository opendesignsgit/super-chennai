// 'use client'

// import React from 'react'
// import Image from 'next/image'
// import Link from 'next/link'
// import Slider from 'react-slick'
// import { ChevronLeft, ChevronRight } from 'lucide-react'

// interface NearbyLocalitiesSectionProps {
//   currentLocality?: string
//   allLocations?: any[]
// }

// function PrevArrow({ onClick }) {
//   return (
//     <button
//       onClick={onClick}
//       className="absolute cursor-pointer neighmainlocationscardleft top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition"
//     >
//       <ChevronLeft size={20} color="#a44294" strokeWidth={3} />
//     </button>
//   )
// }
// function NextArrow({ onClick }) {
//   return (
//     <button
//       onClick={onClick}
//       className="absolute cursor-pointer neighmainlocationscardright top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition"
//     >
//       <ChevronRight size={20} color="#a44294" strokeWidth={3} />
//     </button>
//   )
// }

// export const NearbyLocalitiesSection: React.FC<NearbyLocalitiesSectionProps> = ({
//   currentLocality,
//   allLocations = [],
// }) => {
//   const filteredLocations = allLocations.filter((item) => item.locality !== currentLocality)

//   if (filteredLocations.length === 0) return null

//   const sliderSettings = {
//     dots: false,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     prevArrow: <PrevArrow />,
//     nextArrow: <NextArrow />,

//     responsive: [
//       {
//         breakpoint: 900,
//         settings: {
//           slidesToShow: 3,
//           slidesToScroll: 1,
//         },
//       },
//       {
//         breakpoint: 992,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 1,
//         },
//       },
//       {
//         breakpoint: 768,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 1,
//         },
//       },
//       {
//         breakpoint: 576,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1,
//         },
//       },
//     ],
//   }

//   return (
//     <section className="bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="container max-w-7xl mx-auto">
//         <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 gap-4">
//           <div>
//             <span className="text-[#a44294] !font-semibold mb-3 neighbourtwoparagraph !text-[18px]">
//               Nearby Localities
//             </span>
//             <h2 className="text-2xl font-bold text-gray-900 mb-1 neighbourtwosecondheading">
//               Explore Neighbourhoods Around {currentLocality}
//             </h2>

//             <p className="text-gray-500 mb-1 bodyneighfontsss text-[15px]">
//               Discover vibrant neighbourhoods close to {currentLocality} Each has its own charm,
//               amenities and lifestyle.
//             </p>
//           </div>
//           <Link
//             href="/neighbourhood"
//             className="group cursor-pointer pointer-events-auto flex items-center gap-2 bg-[#a44294] text-white font-semibold text-sm px-4 py-2 rounded-lg transition-all duration-300 hover:scale-101"
//           >
//             View All Localities →
//           </Link>
//         </div>

//         <Slider {...sliderSettings}>
//           {filteredLocations.map((item, index) => (
//             <div key={`carousel-loc-${item.id || item.locality}-${index}`} className="px-2">
//               <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
//                 <div className="relative aspect-[4/2.5] rounded-[5px] overflow-hidden mb-4">
//                   <img
//                     src={item.image?.url || '/images/locationdefult.png'}
//                     alt={item.locality || 'Locality'}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <h3 className="!text-lg font-bold text-gray-900 mb-1 neighbourtwosecondheading">
//                   {item.locality}
//                 </h3>
//                 <p className="text-gray-500 mb-5 bodyneighfontsss text-[15px]">
//                   {/* {item.about || 'Explore key details and essentials here.'} */}

//                   {item.about?.length > 150
//                     ? `${item.about.slice(0, 100)}...`
//                     : item.about || 'Explore key details and essentials here.'}
//                 </p>
//                 <Link
//                   href={`/neighbourhood/${encodeURIComponent(item.locality)}`}
//                   className="mt-auto w-full inline-flex items-center justify-center cursor-pointer pointer-events-auto gap-2 bg-white text-[#a44294] border border-[#a44294] font-semibold text-sm px-4 py-2 rounded-lg hover:bg-[#a44294] hover:text-white transition-colors duration-200 ease-in-out whitespace-nowrap"
//                 >
//                   View Neighbourhood →
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </Slider>
//       </div>
//     </section>
//   )
// }

'use client'

import React from 'react'
import Link from 'next/link'
import Slider, { CustomArrowProps } from 'react-slick'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// Define a proper interface for location objects
interface LocationItem {
  id?: string | number
  locality?: string
  about?: string
  image?: {
    url?: string
  }
}

interface NearbyLocalitiesSectionProps {
  currentLocality?: string
  allLocations?: LocationItem[]
}

// Type the arrow components correctly using react-slick's CustomArrowProps
function PrevArrow({ onClick }: CustomArrowProps) {
  return (
    <button
      onClick={onClick}
      aria-label="Previous slide"
      className="absolute cursor-pointer neighmainlocationscardleft top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition"
    >
      <ChevronLeft size={20} color="#a44294" strokeWidth={3} />
    </button>
  )
}

function NextArrow({ onClick }: CustomArrowProps) {
  return (
    <button
      onClick={onClick}
      aria-label="Next slide"
      className="absolute cursor-pointer neighmainlocationscardright top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition"
    >
      <ChevronRight size={20} color="#a44294" strokeWidth={3} />
    </button>
  )
}

export const NearbyLocalitiesSection: React.FC<NearbyLocalitiesSectionProps> = ({
  currentLocality,
  allLocations = [],
}) => {
  const filteredLocations = allLocations.filter((item) => item.locality !== currentLocality)

  if (filteredLocations.length === 0) return null

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  }

  return (
    <section className="bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="container max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 gap-4">
          <div>
            <span className="text-[#a44294] !font-semibold mb-3 neighbourtwoparagraph !text-[18px]">
              Nearby Localities
            </span>
            <h2 className="text-2xl font-bold text-gray-900 mb-1 neighbourtwosecondheading">
              Explore Neighbourhoods Around {currentLocality}
            </h2>

            <p className="text-gray-500 mb-1 bodyneighfontsss text-[15px]">
              Discover vibrant neighbourhoods close to {currentLocality}. Each has its own charm,
              amenities, and lifestyle.
            </p>
          </div>
          <Link
            href="/neighbourhood"
            className="group cursor-pointer pointer-events-auto flex items-center gap-2 bg-[#a44294] text-white font-semibold text-sm px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105"
          >
            View All Localities →
          </Link>
        </div>

        <Slider {...sliderSettings} className="neighmainlocationscard">
          {filteredLocations.map((item, index) => (
            <div
              // className="neighmainlocationscard"
              key={`carousel-loc-${item.id || item.locality}-${index}`}
            >
              <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
                <div className="relative aspect-[4/2.5] rounded-[5px] overflow-hidden mb-4">
                  <img
                    src={item.image?.url || '/images/locationdefult.png'}
                    alt={item.locality || 'Locality'}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="!text-lg font-bold text-gray-900 mb-1 neighbourtwosecondheading">
                  {item.locality}
                </h3>
                <p className="text-gray-500 mb-5 bodyneighfontsss text-[15px]">
                  {item.about && item.about.length > 100
                    ? `${item.about.slice(0, 100)}...`
                    : item.about || 'Explore key details and essentials here.'}
                </p>
                <Link
                  href={`/neighbourhood/${encodeURIComponent(item.locality || '')}`}
                  className="mt-auto w-full inline-flex items-center justify-center cursor-pointer pointer-events-auto gap-2 bg-white text-[#a44294] border border-[#a44294] font-semibold text-sm px-4 py-2 rounded-lg hover:bg-[#a44294] hover:text-white transition-colors duration-200 ease-in-out whitespace-nowrap"
                >
                  View Neighbourhood →
                </Link>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  )
}
