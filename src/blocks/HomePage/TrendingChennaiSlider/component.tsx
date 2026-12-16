/* eslint-disable @next/next/no-img-element */
'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import defaultImage from '../../../assets/images/default/default.jpeg'
import './style.css'

type TrendingEvent = {
  id: number
  title: string
  slug: string
  createdAt?: string
  updatedAt?: string
  trendingChennai?: {
    description?: string
    image?: {
      url?: string
    }
  }
}

type Props = {
  title?: string
  description?: string
  events: TrendingEvent[]
}

const VISIBLE_COUNT = 3
const DEFAULT_WIDTH = 100
const ACTIVE_WIDTH = 450
const SLIDE_MARGIN = 10

const FALLBACK_IMAGE_SRC = typeof defaultImage === 'string' ? defaultImage : defaultImage.src

export default function TrendingChennaiClient({ title, description, events }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [scrollDir, setScrollDir] = useState<'left' | 'right'>('left')
  const lastScrollY = useRef(0)

  // Latest created items first (descending order)
  const sortedEvents = useMemo(() => {
    return [...(events || [])].sort((a, b) => {
      const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0
      const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0

      if (timeA !== timeB) {
        return timeB - timeA
      }

      return Number(b.id) - Number(a.id)
    })
  }, [events])

  console.log("treing events",events)

  const maxIndex = Math.max(0, sortedEvents.length - VISIBLE_COUNT)
  const sectionTitle = title || 'Trending Chennai'

  const getOffset = (index: number) => {
    let totalOffset = 0

    for (let i = 0; i < index; i++) {
      const isActive = i === currentIndex
      totalOffset += isActive ? ACTIVE_WIDTH + SLIDE_MARGIN : DEFAULT_WIDTH + SLIDE_MARGIN
    }

    return totalOffset
  }

  const offset = getOffset(currentIndex)

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => Math.max(0, prevIndex - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prevIndex) => Math.min(maxIndex, prevIndex + 1))
  }

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      setScrollDir(currentY > lastScrollY.current ? 'left' : 'right')
      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="tredingMainContainer">
      {/* BACKGROUND MARQUEE TEXT */}
      <div className="tredingChennaiRow">
        <div
          className={`TrendingTextBackground ${
            scrollDir === 'right' ? 'Trendingscroll-right' : 'Trendingscroll-left'
          }`}
        >
          <p>
            {sectionTitle} {sectionTitle}
          </p>
        </div>
      </div>

      {/* MAIN SLIDER SECTION */}
      <section className="TrendCheniSec">
        <div className="container max-w-7xl mx-auto flex mainContainerFlexTrending">
          {/* LEFT CONTENT */}
          <div className="trendccol trendcLeft">
            <h2>{sectionTitle}</h2>
            <p className="trendingChennaiText">{description}</p>
          </div>

          {/* RIGHT SLIDER */}
          <div className="trendccol trendcRight relative">
            <div className="overflow-hidden h-[60vh]">
              <div
                className="flex transition-transform duration-500"
                style={{
                  transform: `translateX(-${offset}px)`,
                }}
              >
                {sortedEvents.map((item, index) => {
                  const isActive = index === currentIndex
                  const imgSrc = item.trendingChennai?.image?.url || FALLBACK_IMAGE_SRC

                  return (
                    <div
                      key={`${item.id}-${item.slug}-${index}`}
                      style={{
                        flex: '0 0 auto',
                        width: isActive ? ACTIVE_WIDTH : DEFAULT_WIDTH,
                        height: isActive ? '60vh' : '50vh',
                        margin: '0 5px',
                        transition: '0.6s ease',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <a href={`/trending-chennai/${item.slug}`}>
                        <img src={imgSrc} className="w-full h-full object-cover" alt={item.title} />

                        {isActive && (
                          <div className="hbintCont absolute bottom-0 left-0 w-full h-full flex items-end">
                            <div className="hbintContin">
                              <h3>{item.title}</h3>
                              <p>{item.trendingChennai?.description}</p>
                            </div>
                          </div>
                        )}
                      </a>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* NAVIGATION BUTTONS */}
            <div className="arrows absolute left-[60%] bottom-[4%] flex buttonsTredingSections">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="sldArrow trendingChennaiPrev"
                aria-label="Previous slide"
              />
              <button
                type="button"
                onClick={handleNext}
                disabled={currentIndex >= maxIndex}
                className="sldArrow trendingChennaiNext"
                aria-label="Next slide"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
