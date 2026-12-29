'use client'

import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type PayloadMedia = {
  id?: string | number
  url?: string | null
  alt?: string | null
}

type ChennaiMapModalProps = {
  image?: PayloadMedia | string | number | null
  imageSrc?: string | null
  altTag?: string | null
  closeIcon?: PayloadMedia | string | number | null
  caption?: string | null
}

const resolveMediaUrl = (
  media: ChennaiMapModalProps['image'],
  fallbackUrl?: string | null,
): string => {
  if (typeof media === 'string') {
    const trimmed = media.trim()
    if (
      trimmed.startsWith('/') ||
      trimmed.startsWith('http://') ||
      trimmed.startsWith('https://')
    ) {
      return trimmed
    }
  }
  if (media && typeof media === 'object' && media.url) {
    return media.url
  }
  if (fallbackUrl && fallbackUrl.trim()) {
    return fallbackUrl.trim()
  }
  return ''
}

const resolveMediaAlt = (
  media: ChennaiMapModalProps['image'],
  customAlt?: string | null,
): string => {
  if (customAlt && customAlt.trim()) return customAlt.trim()
  if (media && typeof media === 'object' && media.alt) return media.alt
  return 'chennai transmit'
}

export default function ChennaiMapModalComponent({
  image,
  imageSrc,
  altTag = 'chennai transmit',
  closeIcon,
  caption,
}: ChennaiMapModalProps) {
  const [isOpen, setIsOpen] = useState(false)

  const resolvedSrc = resolveMediaUrl(image, imageSrc)
  const resolvedAlt = resolveMediaAlt(image, altTag)
  const closeIconSrc = resolveMediaUrl(closeIcon, '/images/close-btn.png')

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  if (!resolvedSrc) return null

  return (
    <div className="container max-w-7xl mx-auto px-4">
      <div className="mapingImage">
        {/* Normal Image */}
        <img
          src={resolvedSrc}
          alt={resolvedAlt}
          className="w-64 small h-64 object-cover rounded-2xl cursor-pointer shadow hover:scale-105 transition-transform"
          onClick={() => setIsOpen(true)}
        />

        {/* Modal Popup */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 bigpop"
              onClick={() => setIsOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 30,
                }}
                className="bg-white rounded-2xl p-4 max-w-lg w-full relative bigpopIn"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={resolvedSrc}
                  alt={resolvedAlt}
                  className="w-full h-auto rounded-xl mb-4"
                />
                {caption && <p className="text-sm text-gray-700 text-center mb-3">{caption}</p>}

                {/* New Section Below Image */}
                <div className="space-y-2 text-center">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close modal"
                    className="text-white px-4 py-2 rounded-lg transition popclose flex items-center justify-center mx-auto"
                  >
                    <img alt="Close" src={closeIconSrc} className="closeImg" />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
