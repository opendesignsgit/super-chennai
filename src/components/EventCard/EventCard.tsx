// /* eslint-disable jsx-a11y/alt-text */
// /* eslint-disable @next/next/no-img-element */
// 'use client'
// import Link from 'next/link'
// import React, { useState } from 'react'
// export type EventCardData = {
//   slug?: string
//   title?: string
//   heroImage?: any
//   event?: {
//     title?: string
//     description?: string
//     image?: any
//     eventDates?: {
//       date?: string
//     }[]
//     details?: {
//       eventTime?: string
//     }
//   }
// }
// export const EventCard: React.FC<{ doc: EventCardData }> = ({ doc }) => {
//   const { slug, title, heroImage, event } = doc || {}
//   const firstEvent = event
//   const imageToUse = firstEvent?.image || heroImage
//   const eventDate = firstEvent?.eventDates?.[0]?.date
//   const eventTime = firstEvent?.details?.eventTime
//   const href = `/events-in-chennai/${slug}`
//   const [showAll, setShowAll] = useState(false)
//   const formattedTime = eventTime
//     ? new Date(`1970-01-01T${eventTime}`).toLocaleTimeString([], {
//         hour: '2-digit',
//         minute: '2-digit',
//       })
//     : null
//   return (
//     <div className="bg-white shadow hover:shadow-lg transition-all w-full max-w-[300px] rounded-lg">
//       <Link href={href}>
//         <div className="relative w-full h-[200px] overflow-hidden">
//           {imageToUse && (
//             <img
//               src={typeof imageToUse === 'string' ? imageToUse : imageToUse?.url}
//               className="h-full w-full object-cover rounded-tl-[10px] rounded-tr-[10px] transition-transform duration-500 ease-out hover:scale-110"
//             />
//           )}

//         </div>
//       </Link>
//       <div className="p-4 space-y-2 eventsinglecard">
//         {eventDate && (
//           <span className="datimeContbox flex items-center text-sm text-gray-600 mb-2">
//             {new Date(eventDate).toLocaleDateString()}
//             {formattedTime && ` | ${formattedTime}`}
//           </span>
//         )}
//         <h3 className="font-semibold text-lg eventheadingstyle">{title}</h3>
//         {firstEvent?.description && (
//           <h4 className="EveItemDescrip text-gray-600 text-sm">
//             {showAll || firstEvent.description.length <= 100
//               ? firstEvent.description
//               : firstEvent.description.substring(0, 100) + '...'}

//             {firstEvent.description.length > 100 && (
//               <button
//                 type="button"
//                 onClick={() => setShowAll(!showAll)}
//                 className="ml-1 text-sm text-[#a44294] hover:underline cursor-pointer"
//               >
//                 {showAll ? 'Show less' : 'Read more'}
//               </button>
//             )}
//           </h4>
//         )}
//       </div>
//     </div>
//   )
// }

/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
'use client'

import Link from 'next/link'
import React, { useState } from 'react'

export type EventCardData = {
  slug?: string
  title?: string
  heroImage?: any
  eventsCategory?: {
    id: number | string
    title: string
  }[]
  event?: {
    title?: string
    description?: string
    image?: any
    eventsCategory?: {
      id: number | string
      title: string
    }[]
    eventDates?: {
      date?: string
    }[]
    details?: {
      eventTime?: string
    }
  }
}

export const EventCard: React.FC<{ doc: EventCardData }> = ({ doc }) => {
  const { slug, title, heroImage, event, eventsCategory: rootCategories } = doc || {}
  const firstEvent = event
  const imageToUse = firstEvent?.image || heroImage
  const eventDate = firstEvent?.eventDates?.[0]?.date
  const eventTime = firstEvent?.details?.eventTime
  const href = `/events-in-chennai/${slug}`

  const [showAll, setShowAll] = useState(false)

  // Categories-a event level (ila) root doc level-lurunthu correct-ah eduthukrom
  const categories = firstEvent?.eventsCategory || rootCategories || []

  const formattedTime = eventTime
    ? new Date(`1970-01-01T${eventTime}`).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      })
    : null

  return (
    <div className="bg-white shadow hover:shadow-lg transition-all w-full max-w-[300px] rounded-lg overflow-hidden">
      <Link href={href}>
        <div className="relative w-full h-[200px] overflow-hidden">
          {imageToUse && (
            <img
              src={typeof imageToUse === 'string' ? imageToUse : imageToUse?.url}
              alt={title || 'Event Image'}
              className="h-full w-full object-cover rounded-tl-[10px] rounded-tr-[10px] transition-transform duration-500 ease-out hover:scale-110"
            />
          )}

          {/* Categories Badge Fix */}
          {categories.length > 0 && (
            <div className="absolute top-3 right-3 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <span
                  key={cat.id}
                  className="bg-gradient-to-r from-[#a44294] to-[#701c67] text-white px-2 py-1 rounded-full text-xs font-medium shadow-md"
                >
                  {cat.title?.trim()}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>

      <div className="p-4 space-y-2 eventsinglecard">
        {eventDate && (
          <span className="datimeContbox flex items-center text-sm text-gray-600 mb-2">
            {new Date(eventDate).toLocaleDateString()}
            {formattedTime && ` | ${formattedTime}`}
          </span>
        )}

        <h3 className="font-semibold text-lg eventheadingstyle">{title}</h3>

        {firstEvent?.description && (
          <div className="EveItemDescrip text-gray-600 text-sm poppinsfamilyyy">
            <span>
              {showAll || firstEvent.description.length <= 100
                ? firstEvent.description
                : firstEvent.description.substring(0, 100) + '...'}
            </span>{' '}
            {'  '}
            {firstEvent.description.length > 100 && (
              <button
                type="button"
                onClick={() => setShowAll(!showAll)}
                className="mt-1 text-sm text-[#a44294] hover:underline cursor-pointer bg-transparent border-none p-0"
              >
                {'  '}
                {showAll ? 'Show less' : 'Read more'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
