'use client'

import React, { useState } from 'react'

export type LocationItem = {
  id?: string | null
  label: string
  link: string
}

export type RestaurantPoint = {
  id?: string | null
  name: string
  date?: string | null
  description: string
  subDescription?: string | null
  locations?: LocationItem[] | null
}

export type RestaurantSection = {
  id?: string | number | null
  title: string
  points?: RestaurantPoint[] | null
}

export type RestaurantsBlockProps = {
  heading?: string | null
  newBatchDays?: number | null
  sections?: RestaurantSection[] | null
}

function parseDdMmYyyy(dateStr?: string | null): Date | null {
  if (!dateStr) return null
  const parts = dateStr.trim().split('/').map(Number)
  if (parts.length !== 3) return null
  const [day, month, year] = parts
  if (!day || !month || !year) return null
  const parsed = new Date(year, month - 1, day)
  parsed.setHours(0, 0, 0, 0)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

function isNewBatch(dateStr?: string | null, maxAgeDays = 10): boolean {
  const parsed = parseDdMmYyyy(dateStr)
  if (!parsed) return false

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // End date = given date + (maxAgeDays - 1) days
  // e.g., date = 01/01/2027, maxAgeDays = 10 -> badge shows up to 10/01/2027 (inclusive)
  const endDate = new Date(parsed)
  endDate.setDate(endDate.getDate() + (maxAgeDays - 1))

  // Show NEW badge for upcoming dates (before parsed date) AND through the 10-day window
  return today.getTime() <= endDate.getTime()
}

type TruncatedTextProps = {
  text?: string | null
  limit?: number
}

const TruncatedText: React.FC<TruncatedTextProps> = ({ text = '', limit = 120 }) => {
  const [showAll, setShowAll] = useState(false)

  if (!text) return null

  const isLong = text.length > limit
  const displayText = showAll || !isLong ? text : `${text.slice(0, limit)}...`

  return (
    <span>
      <span>{displayText}</span>
      {isLong && (
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="ml-1 text-sm font-medium text-[#a44294] hover:underline cursor-pointer"
        >
          {showAll ? 'Show less' : 'Read more'}
        </button>
      )}
    </span>
  )
}

type ExpandableLocationsProps = {
  items: LocationItem[]
  maxVisible?: number
}

const ExpandableLocations: React.FC<ExpandableLocationsProps> = ({ items, maxVisible = 3 }) => {
  const [expanded, setExpanded] = useState(false)
  const visibleItems = expanded ? items : items.slice(0, maxVisible)
  const hasMore = items.length > maxVisible

  return (
    <div className="flex flex-wrap gap-2 mt-2 overflow-y-auto transition-all duration-300 max-h-20 custom-scrollbar">
      {visibleItems.map((loc, i) => (
        <a
          key={loc.id ?? `${loc.label}-${i}`}
          href={loc.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline text-sm bg-blue-50 px-2 py-1 rounded locicon"
        >
          {loc.label}
        </a>
      ))}
      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="text-xs font-medium text-[#a44294] hover:underline"
        >
          {expanded ? 'Show less' : `+${items.length - maxVisible} more`}
        </button>
      )}
    </div>
  )
}

export const RestaurantsComponent: React.FC<RestaurantsBlockProps> = ({
  heading = 'Notable Restaurants in Chennai',
  newBatchDays = 30,
  sections = [],
}) => {
  if (!sections || sections.length === 0) return null

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8 pt-15 nightlife">
      <h3 className="text-3xl font-bold mb-10 text-center">
        {heading || 'Notable Restaurants in Chennai'}
      </h3>

      {sections.map((section, sectionIdx) => (
        <div key={section.id ?? sectionIdx} className="nightlifesecIn mb-10">
          <h2 className="text-2xl font-semibold mb-6">{section.title}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {section.points?.map((point, idx) => {
              const showNewBadge = isNewBatch(point.date, newBatchDays ?? 30)

              return (
                <div
                  key={point.id ?? `${point.name}-${idx}`}
                  className={`card relative p-5 border rounded-2xl shadow transition bg-white ${
                    showNewBadge ? 'animate-fadeInUp' : ''
                  }`}
                >
                  {showNewBadge && (
                    <span className="absolute top-3 right-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                      NEW
                    </span>
                  )}

                  <h3 className="text-xl font-semibold mb-2">{point.name}</h3>

                  <TruncatedText text={point.description} limit={120} />

                  {point.subDescription && (
                    <TruncatedText text={point.subDescription} limit={120} />
                  )}

                  {point.locations && point.locations.length > 0 && (
                    <ExpandableLocations items={point.locations} maxVisible={3} />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export default RestaurantsComponent
