/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-hooks/rules-of-hooks */
'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

type PayloadMedia = {
  id: string | number
  url?: string | null
  alt?: string | null
}

type VolunteerSlideItem = {
  id?: string | null
  image?: PayloadMedia | string | number | null
  altTag?: string | null
  title: string
  subtitle?: string | null
  description?: string | null
  ctaLabel?: string | null
  link?: string | null
}

type BecomeVolunteerAltProps = {
  runningTextLine1?: string | null
  runningTextLine2?: string | null
  headingSmall?: string | null
  headingMain?: string | null
  description?: string | null
  slides?: VolunteerSlideItem[] | null
}

const DUMMY_VOLUNTEER_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
      </defs>
      <rect width="900" height="600" fill="url(#g)"/>
      <circle cx="450" cy="255" r="56" fill="#475569"/>
      <path d="M330 415c0-62 54-105 120-105s120 43 120 105" fill="#475569"/>
      <text x="450" y="485" text-anchor="middle" fill="#cbd5e1" font-family="Arial, sans-serif" font-size="24">
        Loading Volunteer Image...
      </text>
    </svg>`,
  )

const FALLBACK_SLIDE_IMAGES = [
  '/images/Volunteer-Images/BacameAvolunterImage0.png',
  '/images/Volunteer-Images/BacameAvolunterImage1.png',
  '/images/Volunteer-Images/BacameAvolunterImage3.png',
  '/images/Volunteer-Images/BacameAvolunterImage4.png',
]

const resolveMediaUrl = (media: VolunteerSlideItem['image']): string => {
  if (!media) return ''
  if (typeof media === 'string') return media
  if (typeof media === 'object' && media.url) return media.url
  return ''
}

const resolveMediaAlt = (
  media: VolunteerSlideItem['image'],
  customAlt?: string | null,
  fallback?: string,
): string => {
  if (customAlt && customAlt.trim()) return customAlt
  if (media && typeof media === 'object' && media.alt) return media.alt
  return fallback || 'Chennai Volunteers'
}

export default function BecomeVolunteerAltComponent({
  runningTextLine1 = 'BECOME A',
  runningTextLine2 = 'VOLUNTEER',
  headingSmall = 'BECOME A',
  headingMain = 'Volunteer',
  description = 'Change things! Contribute your time and expertise to worthwhile causes in Chennai.',
  slides = [],
}: BecomeVolunteerAltProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [useDummy, setUseDummy] = useState(false)

  const items = Array.isArray(slides) ? slides : []
  const safeIndex = items.length > 0 ? currentSlide % items.length : 0
  const activeSlide = items[safeIndex]

  if (!activeSlide) return null

  const resolvedUrl = resolveMediaUrl(activeSlide.image)
  const fallbackSlideUrl = FALLBACK_SLIDE_IMAGES[safeIndex % FALLBACK_SLIDE_IMAGES.length]
  const targetSrc = resolvedUrl || fallbackSlideUrl || DUMMY_VOLUNTEER_IMAGE
  const imageAlt = resolveMediaAlt(activeSlide.image, activeSlide.altTag, activeSlide.title)

  useEffect(() => {
    setIsLoaded(false)
    setUseDummy(false)
  }, [safeIndex, resolvedUrl])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % items.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + items.length) % items.length)
  }

  return (
    <div className="Becameavolunteerbg volAltSectionWrapper">
      {/* Running Background Text */}
      <div className="runningTextContainer">
        <p className="runningText">
          {runningTextLine1} <br /> {runningTextLine2}{' '}
        </p>
      </div>

      <div className="BecameavolunteerContent">
        {headingSmall && <h4>{headingSmall}</h4>}
        {headingMain && <h2>{headingMain}</h2>}
        {description && <h6>{description}</h6>}
      </div>

      <div className="volunteerSlider container max-w-7xl mx-auto px-4">
        <div className="volunteerContainer">
          <div className="volunteerSectionImage relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id || targetSrc || safeIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="relative w-full h-full"
              >
                {/* Dummy placeholder shown while image is loading */}
                {!isLoaded && !useDummy && (
                  <img
                    src={DUMMY_VOLUNTEER_IMAGE}
                    alt={`${imageAlt} placeholder`}
                    aria-hidden="true"
                    className="w-full h-full object-cover"
                  />
                )}

                <img
                  src={useDummy ? DUMMY_VOLUNTEER_IMAGE : targetSrc}
                  alt={imageAlt}
                  onLoad={() => setIsLoaded(true)}
                  onError={() => {
                    if (!useDummy && fallbackSlideUrl && targetSrc !== fallbackSlideUrl) {
                      setUseDummy(false)
                    } else {
                      setUseDummy(true)
                    }
                    setIsLoaded(true)
                  }}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    isLoaded || useDummy ? 'opacity-100' : 'opacity-0 absolute inset-0'
                  }`}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="volunteerSectionContent">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id || `${activeSlide.title}-${safeIndex}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5 }}
              >
                <h3>{activeSlide.title}</h3>
                {activeSlide.subtitle && <h4>{activeSlide.subtitle}</h4>}
                {activeSlide.description && <p>{activeSlide.description}</p>}
                {activeSlide.link && (
                  <div className="linksContainer">
                    <Link href={activeSlide.link} className="exploreMoreLink">
                      {activeSlide.ctaLabel || 'Explore More'}
                    </Link>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {items.length > 1 && (
              <div className="sliderControlsVolunteer">
                <div className="leftarrowVolunteer cursor-pointer" onClick={prevSlide}></div>
                <div className="rightarrowVolunteer cursor-pointer" onClick={nextSlide}></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
