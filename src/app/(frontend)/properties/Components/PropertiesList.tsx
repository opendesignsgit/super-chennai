// /* eslint-disable @next/next/no-img-element */
// 'use client'

// import React, { useRef, useState } from 'react'
// import Link from 'next/link'
// import Image from 'next/image'
// import { formatPrice } from '../utils/filterHelpers'
// import PropertyCardSkeleton from '../Components/PropertyCardSkeleton'
// import FiltersSidebar from '../Components/FiltersSidebar'

// export default function PropertiesList({
//   properties = [],
//   loading = false,
//   sortBy = '-createdAt',
//   onSortChange,
//   filters,
//   totalResults = 0,
//   onCheckboxChange,
//   onBudgetChange,
//   onClearAll,
//   setUseTopFilter,
//   showMobileFilter,
//   setShowMobileFilter,
// }: any) {
//   const scrollItems = []
//   const scrollRef = useRef(null)
//   const [canScrollLeft, setCanScrollLeft] = useState(false)
//   const [canScrollRight, setCanScrollRight] = useState(false)

//   // 1. Image Resolution Helper

//   const getImageUrl = (item: any): string => {
//     const rawUrl =
//       item?.heroImage?.sizes?.small?.url ||
//       item?.heroImage?.url ||
//       item?.images?.[0]?.image?.sizes?.small?.url ||
//       item?.images?.[0]?.image?.url ||
//       item?.featuredImage?.url ||
//       item?.media?.[0]?.url

//     if (!rawUrl) return '/images/property-placeholder.jpg'
//     if (rawUrl.startsWith('/')) {
//       const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || ''
//       return `${serverUrl}${rawUrl}`
//     }

//     return rawUrl
//   }

//   // 2. Location Name Helper
//   const getLocationName = (item: any): string => {
//     const loc = item?.propertyLocation || item?.location
//     if (!loc) return 'Chennai'
//     if (typeof loc === 'string') return loc
//     if (typeof loc === 'object') {
//       return loc.label || loc.locality || loc.city || loc.name || loc.value || 'Chennai'
//     }
//     return 'Chennai'
//   }

//   // 3. BHK Display Helper (Handles Array or Single Field)
//   const getBhkText = (item: any): string => {
//     if (Array.isArray(item?.bhk) && item.bhk.length > 0) {
//       return item.bhk.map((b: any) => b.label || b.value).join(', ')
//     }
//     if (item?.bedrooms) return `${item.bedrooms} BHK`
//     if (typeof item?.bhk === 'object') return item.bhk?.label || item.bhk?.value || '-'
//     return item?.bhk ? String(item.bhk) : '-'
//   }

//   // 4. Area Range Helper
//   const getAreaText = (item: any): string => {
//     if (item?.squareFeetRange?.minSqft && item?.squareFeetRange?.maxSqft) {
//       return `${item.squareFeetRange.minSqft} - ${item.squareFeetRange.maxSqft}`
//     }
//     if (typeof item?.area === 'object') {
//       return item.area?.minSqft || item.area?.value || '-'
//     }
//     return item?.area || '-'
//   }

//   return (
//     <div className="properties-list-container w-full">
//       {/* Header Controls */}
//       <div className="sidebarrightCards">
//         <div className="flex items-center gap-4">
//           <button
//             type="button"
//             className="md:hidden flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-700"
//             onClick={() => setShowMobileFilter(!showMobileFilter)}
//           >
//             <img src="/images/icons/filter-icon.svg" alt="Filter" className="w-4 h-4" />
//             Filters
//           </button>
//           <span className="text-sm font-semibold text-gray-700">
//             Showing <span className="text-[#a44294]">{totalResults}</span> Properties
//           </span>
//         </div>

//         <div className="flex items-center gap-2 mt-2 sm:mt-0">
//           <label className="">Sort By:</label>
//           <select
//             value={sortBy}
//             onChange={(e) => onSortChange(e.target.value)}
//             className="bg-gray-50 border border-gray-200 text-gray-700 text-xs rounded-lg p-2 focus:outline-none focus:border-[#a44294]"
//           >
//             <option value="-createdAt">Newest First</option>
//             <option value="createdAt">Oldest First</option>
//             <option value="price">Price: Low to High</option>
//             <option value="-price">Price: High to Low</option>
//           </select>
//         </div>
//       </div>

//       {/* Mobile Filter Drawer */}
//       {showMobileFilter && (
//         <div className="fixed inset-0 z-50 bg-black/50 flex justify-end md:hidden">
//           <div className="w-[80%] max-w-[320px] bg-white h-full overflow-y-auto p-4">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="font-bold text-gray-800">Filters</h3>
//               <button
//                 type="button"
//                 className="text-gray-500 text-xl font-bold"
//                 onClick={() => setShowMobileFilter(false)}
//               >
//                 ✕
//               </button>
//             </div>
//             <FiltersSidebar
//               filters={filters}
//               onCheckboxChange={onCheckboxChange}
//               onBudgetChange={onBudgetChange}
//               onClearAll={onClearAll}
//               setUseTopFilter={setUseTopFilter}
//             />
//           </div>
//         </div>
//       )}

//       {/* Property Cards Grid */}
//       {loading ? (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {[1, 2, 3, 4].map((n) => (
//             <PropertyCardSkeleton key={n} />
//           ))}
//         </div>
//       ) : properties.length === 0 ? (
//         <div className="bg-white rounded-xl border border-gray-100 p-12 text-center my-6">
//           <h3 className="text-lg font-bold text-gray-800 mb-1">No Properties Found</h3>
//           <p className="text-xs text-gray-500 mb-4">
//             Try adjusting your search or resetting your filters to view more listings.
//           </p>
//           <button
//             type="button"
//             onClick={onClearAll}
//             className="bg-[#a44294] text-white text-xs px-4 py-2 rounded-lg font-medium hover:bg-[#8b357d] transition-colors"
//           >
//             Clear Filters
//           </button>
//         </div>
//       ) : (
//         // <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

//         <>
//           {properties.map((item: any) => {
//             const imageUrl = getImageUrl(item)
//             const locationName = getLocationName(item)
//             const purposeText = item.purpose ? String(item.purpose).toUpperCase() : 'FOR SALE'
//             const bhkText = getBhkText(item)
//             const areaText = getAreaText(item)
//             const builderName = item.society?.builder || item.society?.name

//             return (
//               <div className="hidden md:block">
//                 <div className="PropertiesCard" key={item.id}>
//                   <div className="mainPropertiesCards relative">
//                     {(item.featured || item.urgentSale || purposeText) && (
//                       <div className="absolute top-2 left-2 flex gap-1 z-10">
//                         {item.featured && (
//                           <span className="bg-green-600 text-white text-[10px] px-2 py-[2px] rounded font-medium shadow-sm">
//                             Featured
//                           </span>
//                         )}
//                         {item.urgentSale && (
//                           <span className="bg-red-600 text-white text-[10px] px-2 py-[2px] rounded font-medium shadow-sm">
//                             Urgent Sale
//                           </span>
//                         )}
//                         {purposeText && (
//                           <span className="bg-yellow-500 text-white text-[10px] px-2 py-[2px] rounded font-medium shadow-sm">
//                             {purposeText}
//                           </span>
//                         )}
//                       </div>
//                     )}

//                     <img
//                       src={imageUrl}
//                       alt={item.title || 'Property'}
//                       className="propertyImage object-cover rounded-md min-w-[200px] max-w-[400px] h-[260px] w-full"
//                     />

//                     <div className="propertyDetails">
//                       <h4>{item.title}</h4>
//                       {builderName && builderName.trim() !== '' && <h5>by {builderName}</h5>}

//                       <div className="flex justify-between items-baseline mt-1 mb-1">
//                         <div className="text-lg font-bold text-gray-900">
//                           {formatPrice(item.price)}
//                         </div>
//                         {item.pricePerSqft && (
//                           <span className="text-[11px] text-gray-400 font-medium">
//                             ₹{item.pricePerSqft}/sq.ft
//                           </span>
//                         )}
//                       </div>

//                       {locationName && (
//                         <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
//                           <span className="text-red-500">📍</span> {locationName}
//                         </p>
//                       )}

//                       <div className="maincontainerItems scrollWrapper relative">
//                         {/* LEFT ARROW */}
//                         {properties.length > 1 && canScrollLeft && (
//                           <button
//                             type="button"
//                             className="scrollBtn left"
//                             onClick={() =>
//                               scrollRef.current?.scrollBy({
//                                 left: -200,
//                                 behavior: 'smooth',
//                               })
//                             }
//                           >
//                             <svg
//                               xmlns="http://www.w3.org/2000/svg"
//                               width="15"
//                               height="15"
//                               viewBox="0 0 24 24"
//                               fill="none"
//                               stroke="currentColor"
//                               strokeWidth="2"
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                             >
//                               <polyline points="15 18 9 12 15 6" />
//                             </svg>
//                           </button>
//                         )}

//                         {/* SCROLL AREA */}
//                         <div className="scrollContainer" ref={scrollRef}>
//                           <div className="aboutPlotsSize flex flex-nowrap text-capitalize">
//                             {scrollItems.map((scItem, i) => (
//                               <div key={i} className="flex flex-col items-start cardpropertyslide">
//                                 <span>{scItem.value}</span>
//                               </div>
//                             ))}
//                           </div>
//                         </div>

//                         {/* RIGHT ARROW */}
//                         {scrollItems.length > 0 && canScrollRight && (
//                           <button
//                             type="button"
//                             className="scrollBtn right"
//                             onClick={() =>
//                               scrollRef.current?.scrollBy({
//                                 left: 200,
//                                 behavior: 'smooth',
//                               })
//                             }
//                           >
//                             <svg
//                               xmlns="http://www.w3.org/2000/svg"
//                               width="15"
//                               height="15"
//                               viewBox="0 0 24 24"
//                               fill="none"
//                               stroke="currentColor"
//                               strokeWidth="2"
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                             >
//                               <polyline points="9 18 15 12 9 6" />
//                             </svg>
//                           </button>
//                         )}
//                       </div>

//                       <p className="propertContent line-clamp-5">
//                         {item.description ||
//                           `BHK: ${bhkText} • Area: ${areaText} sq.ft • Furnishing: ${item.furnishing || 'N/A'}`}
//                       </p>

//                       <div className="uploadedDetailsproperty mt-2">
//                         <div className="flex flex-col gap-1">
//                           {item.society?.totalUnits && (
//                             <span
//                               className="inline-flex items-center text-sm font-semibold px-3 py-1 rounded-full"
//                               style={{ backgroundColor: '#f3e5f5', color: '#a34493' }}
//                             >
//                               <svg
//                                 xmlns="http://www.w3.org/2000/svg"
//                                 className="w-4 h-4 mr-1"
//                                 fill="none"
//                                 viewBox="0 0 24 24"
//                                 stroke="currentColor"
//                                 strokeWidth={2}
//                                 style={{ color: '#a34493' }}
//                               >
//                                 <path
//                                   strokeLinecap="round"
//                                   strokeLinejoin="round"
//                                   d="M3 7h18M3 12h18m-7 5h7"
//                                 />
//                               </svg>
//                               Total Units:
//                               <span className="ml-1">{item.society.totalUnits}</span>
//                             </span>
//                           )}

//                           {item.listedBy && (
//                             <span className="text-xs text-gray-500">
//                               Posted by:{' '}
//                               <span className="font-bold text-gray-700 capitalize">
//                                 {item.listedBy}
//                               </span>
//                             </span>
//                           )}
//                         </div>

//                         <div className="propertyViewButton mt-2 flex justify-between items-center w-full">
//                           {item.society?.externalUrl && (
//                             <a
//                               href={item.society.externalUrl}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               className="propertyViewDetails flex items-center gap-1"
//                             >
//                               Official Project Link
//                               <img
//                                 className="propertyAroWwCLick"
//                                 src="/images/icons/right-side-arrow-superchennai.svg"
//                                 alt="arrow"
//                               />
//                             </a>
//                           )}

//                           <Link
//                             href={
//                               item.officialView
//                                 ? item.society?.externalUrl || `/properties/${item.slug || item.id}`
//                                 : `/properties/${item.slug || item.id}`
//                             }
//                             target={item.officialView ? '_blank' : undefined}
//                             rel={item.officialView ? 'noopener noreferrer' : undefined}
//                           >
//                             <button
//                               type="button"
//                               className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//                             >
//                               View
//                             </button>
//                           </Link>
//                         </div>

//                         {isContactModalOpen && (
//                           <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
//                             <div className="relative w-full max-w-lg bg-white rounded-xl ">
//                               <button
//                                 type="button"
//                                 className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-2xl font-bold"
//                                 onClick={() => setIsContactModalOpen(false)}
//                               >
//                                 &times;
//                               </button>

//                               <ContactForm
//                                 entity={{
//                                   id: item.id,
//                                   slug: item.slug,
//                                   type: item.propertyType?.value || 'N/A',
//                                   purpose: item.purpose || 'N/A',
//                                   title: item.title || 'N/A',
//                                   societyName: item?.society?.name || 'N/A',
//                                   builderName: builderName || 'N/A',
//                                   contactInfo: item?.contactInfo || {},
//                                   contactEmail: item?.contactInfo?.email || 'N/A',
//                                   publishedAt: item?.publishedAt || null,
//                                 }}
//                               />
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )
//           })}
//         </>
//       )}
//     </div>
//   )
// }

/* eslint-disable @next/next/no-img-element */
'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { formatPrice } from '../utils/filterHelpers'
import PropertyCardSkeleton from '../Components/PropertyCardSkeleton'
import FiltersSidebar from '../Components/FiltersSidebar'
// import ContactForm from '../Components/ContactForm'

export default function PropertiesList({
  properties = [],
  loading = false,
  sortBy = '-createdAt',
  onSortChange,
  filters,
  totalResults = 0,
  onCheckboxChange,
  onBudgetChange,
  onClearAll,
  setUseTopFilter,
  showMobileFilter,
  setShowMobileFilter,
}: any) {
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  // 1. Image Resolution Helper
  const getImageUrl = (item: any): string => {
    const rawUrl =
      item?.heroImage?.sizes?.small?.url ||
      item?.heroImage?.url ||
      item?.images?.[0]?.image?.sizes?.small?.url ||
      item?.images?.[0]?.image?.url ||
      item?.featuredImage?.url ||
      item?.media?.[0]?.url

    if (!rawUrl) return '/images/property-placeholder.jpg'
    if (rawUrl.startsWith('/')) {
      const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || ''
      return `${serverUrl}${rawUrl}`
    }

    return rawUrl
  }

  // 2. Location Name Helper
  const getLocationName = (item: any): string => {
    const loc = item?.propertyLocation || item?.location
    if (!loc) return 'Chennai'
    if (typeof loc === 'string') return loc
    if (typeof loc === 'object') {
      return loc.label || loc.locality || loc.city || loc.name || loc.value || 'Chennai'
    }
    return 'Chennai'
  }

  // 3. BHK Display Helper (Handles Array or Single Field)
  const getBhkText = (item: any): string => {
    if (Array.isArray(item?.bhk) && item.bhk.length > 0) {
      return item.bhk.map((b: any) => b.label || b.value).join(', ')
    }
    if (item?.bedrooms) return `${item.bedrooms} BHK`
    if (typeof item?.bhk === 'object') return item.bhk?.label || item.bhk?.value || '-'
    return item?.bhk ? String(item.bhk) : '-'
  }

  // 4. Area Range Helper
  const getAreaText = (item: any): string => {
    if (item?.squareFeetRange?.minSqft && item?.squareFeetRange?.maxSqft) {
      return `${item.squareFeetRange.minSqft} - ${item.squareFeetRange.maxSqft}`
    }
    if (typeof item?.area === 'object') {
      return item.area?.minSqft || item.area?.value || '-'
    }
    return item?.area || '-'
  }

  // 5. Horizontal Scroll Items Helper
  const getScrollItems = (item: any, bhkText: string, areaText: string) => {
    const items: { value: string }[] = []

    if (bhkText && bhkText !== '-') {
      items.push({ value: bhkText })
    }
    if (areaText && areaText !== '-') {
      items.push({ value: `${areaText} sq.ft` })
    }
    if (item?.furnishing) {
      items.push({ value: String(item.furnishing) })
    }
    if (item?.society?.possessionStatus) {
      items.push({ value: String(item.society.possessionStatus) })
    }
    if (Array.isArray(item?.features)) {
      item.features.forEach((feat: any) => {
        const label = feat?.feature || feat?.label || feat?.name
        if (label) items.push({ value: String(label) })
      })
    }

    return items
  }

  const updateScrollButtons = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 0)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }

  useEffect(() => {
    updateScrollButtons()
    window.addEventListener('resize', updateScrollButtons)
    return () => window.removeEventListener('resize', updateScrollButtons)
  }, [properties])

  return (
    <div className="properties-list-container w-full">
      {/* Header Controls */}
      <div className="sidebarrightCards">
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="md:hidden flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-700"
            onClick={() => setShowMobileFilter(!showMobileFilter)}
          >
            <img src="/images/icons/filter-icon.svg" alt="Filter" className="w-4 h-4" />
            Filters
          </button>
          <span className="text-sm font-semibold text-gray-700">
            Showing <span className="text-[#a44294]">{totalResults}</span> Properties
          </span>
        </div>

        <div className="flex items-center gap-2 mt-2 sm:mt-0">
          <label className="">Sort By:</label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-gray-50 border border-gray-200 text-gray-700 text-xs rounded-lg p-2 focus:outline-none focus:border-[#a44294]"
          >
            <option value="-createdAt">Newest First</option>
            <option value="createdAt">Oldest First</option>
            <option value="price">Price: Low to High</option>
            <option value="-price">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end md:hidden">
          <div className="w-[80%] max-w-[320px] bg-white h-full overflow-y-auto p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800">Filters</h3>
              <button
                type="button"
                className="text-gray-500 text-xl font-bold"
                onClick={() => setShowMobileFilter(false)}
              >
                ✕
              </button>
            </div>
            <FiltersSidebar
              filters={filters}
              onCheckboxChange={onCheckboxChange}
              onBudgetChange={onBudgetChange}
              onClearAll={onClearAll}
              setUseTopFilter={setUseTopFilter}
            />
          </div>
        </div>
      )}

      {/* Property Cards List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <PropertyCardSkeleton key={n} />
          ))}
        </div>
      ) : properties.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center my-6">
          <h3 className="text-lg font-bold text-gray-800 mb-1">No Properties Found</h3>
          <p className="text-xs text-gray-500 mb-4">
            Try adjusting your search or resetting your filters to view more listings.
          </p>
          <button
            type="button"
            onClick={onClearAll}
            className="bg-[#a44294] text-white text-xs px-4 py-2 rounded-lg font-medium hover:bg-[#8b357d] transition-colors"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          {properties.map((item: any) => {
            const imageUrl = getImageUrl(item)
            const locationName = getLocationName(item)
            const purposeText = item.purpose ? String(item.purpose).toUpperCase() : 'FOR SALE'
            const bhkText = getBhkText(item)
            const areaText = getAreaText(item)
            const builderName = item.society?.builder || item.society?.name
            const scrollItems = getScrollItems(item, bhkText, areaText)

            return (
              <div className="hidden md:block" key={item.id}>
                <div className="PropertiesCard">
                  <div className="mainPropertiesCards relative">
                    {(item.featured || item.urgentSale || purposeText) && (
                      <div className="absolute top-2 left-2 flex gap-1 z-10">
                        {item.featured && (
                          <span className="bg-green-600 text-white text-[10px] px-2 py-[2px] rounded font-medium shadow-sm">
                            Featured
                          </span>
                        )}
                        {item.urgentSale && (
                          <span className="bg-red-600 text-white text-[10px] px-2 py-[2px] rounded font-medium shadow-sm">
                            Urgent Sale
                          </span>
                        )}
                        {purposeText && (
                          <span className="bg-yellow-500 text-white text-[10px] px-2 py-[2px] rounded font-medium shadow-sm">
                            {purposeText}
                          </span>
                        )}
                      </div>
                    )}

                    <img
                      src={imageUrl}
                      alt={item.title || 'Property'}
                      className="propertyImage object-cover rounded-md min-w-[200px] max-w-[400px] h-[260px] w-full"
                    />

                    <div className="propertyDetails">
                      <h4>{item.title}</h4>
                      {builderName && builderName.trim() !== '' && <h5>by {builderName}</h5>}

                      <div className="flex justify-between items-baseline mt-1 mb-1">
                        <div className="text-lg font-bold text-gray-900">
                          {formatPrice(item.price)}
                        </div>
                        {item.pricePerSqft && (
                          <span className="text-[11px] text-gray-400 font-medium">
                            ₹{item.pricePerSqft}/sq.ft
                          </span>
                        )}
                      </div>

                      {locationName && (
                        <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
                          <span className="text-red-500">📍</span> {locationName}
                        </p>
                      )}

                      <div className="maincontainerItems scrollWrapper relative">
                        {/* LEFT ARROW */}
                        {scrollItems.length > 1 && canScrollLeft && (
                          <button
                            type="button"
                            className="scrollBtn left"
                            onClick={() =>
                              scrollRef.current?.scrollBy({
                                left: -200,
                                behavior: 'smooth',
                              })
                            }
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="15 18 9 12 15 6" />
                            </svg>
                          </button>
                        )}

                        {/* SCROLL AREA */}
                        <div
                          className="scrollContainer"
                          ref={scrollRef}
                          onScroll={updateScrollButtons}
                        >
                          <div className="aboutPlotsSize flex flex-nowrap text-capitalize">
                            {scrollItems.map((scItem, i) => (
                              <div key={i} className="flex flex-col items-start cardpropertyslide">
                                <span>{scItem.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* RIGHT ARROW */}
                        {scrollItems.length > 0 && canScrollRight && (
                          <button
                            type="button"
                            className="scrollBtn right"
                            onClick={() =>
                              scrollRef.current?.scrollBy({
                                left: 200,
                                behavior: 'smooth',
                              })
                            }
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="9 18 15 12 9 6" />
                            </svg>
                          </button>
                        )}
                      </div>

                      <p className="propertContent line-clamp-5">
                        {item.description ||
                          `BHK: ${bhkText} • Area: ${areaText} sq.ft • Furnishing: ${item.furnishing || 'N/A'}`}
                      </p>

                      <div className="uploadedDetailsproperty mt-2">
                        <div className="flex flex-col gap-1">
                          {item.society?.totalUnits && (
                            <span
                              className="inline-flex items-center text-sm font-semibold px-3 py-1 rounded-full"
                              style={{ backgroundColor: '#f3e5f5', color: '#a34493' }}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-4 h-4 mr-1"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                                style={{ color: '#a34493' }}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M3 7h18M3 12h18m-7 5h7"
                                />
                              </svg>
                              Total Units:
                              <span className="ml-1">{item.society.totalUnits}</span>
                            </span>
                          )}

                          {item.listedBy && (
                            <span className="text-xs text-gray-500">
                              Posted by:{' '}
                              <span className="font-bold text-gray-700 capitalize">
                                {item.listedBy}
                              </span>
                            </span>
                          )}
                        </div>

                        <div className="propertyViewButton mt-2 flex justify-between items-center w-full">
                          {item.society?.externalUrl && (
                            <a
                              href={item.society.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="propertyViewDetails flex items-center gap-1"
                            >
                              Official Project Link
                              <img
                                className="propertyAroWwCLick"
                                src="/images/icons/right-side-arrow-superchennai.svg"
                                alt="arrow"
                              />
                            </a>
                          )}

                          <Link
                            href={
                              item.officialView
                                ? item.society?.externalUrl || `/properties/${item.slug || item.id}`
                                : `/properties/${item.slug || item.id}`
                            }
                            target={item.officialView ? '_blank' : undefined}
                            rel={item.officialView ? 'noopener noreferrer' : undefined}
                          >
                            <button
                              type="button"
                              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                            >
                              View
                            </button>
                          </Link>
                        </div>

                        {/* {isContactModalOpen && (
                          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                            <div className="relative w-full max-w-lg bg-white rounded-xl ">
                              <button
                                type="button"
                                className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-2xl font-bold"
                                onClick={() => setIsContactModalOpen(false)}
                              >
                                &times;
                              </button>

                              <ContactForm
                                entity={{
                                  id: item.id,
                                  slug: item.slug,
                                  type: item.propertyType?.value || 'N/A',
                                  purpose: item.purpose || 'N/A',
                                  title: item.title || 'N/A',
                                  societyName: item?.society?.name || 'N/A',
                                  builderName: builderName || 'N/A',
                                  contactInfo: item?.contactInfo || {},
                                  contactEmail: item?.contactInfo?.email || 'N/A',
                                  publishedAt: item?.publishedAt || null,
                                }}
                              />
                            </div>
                          </div>
                        )} */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </>
      )}
    </div>
  )
}
